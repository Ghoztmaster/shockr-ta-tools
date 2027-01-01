"""
Shockr Alliance Server — scan receiver and base viewer API.

Security-first:
- Per-player API keys via self-enrollment (bcrypt hashed); the shared
  per-alliance key is still accepted during a transition period
- Rate limiting per IP
- Strict Pydantic validation on all input
- Alliance-scoped data access (derived from key, not user input)
- Website (pages + viewer API) behind a session cookie from /login with the
  personal API key (server/web_auth.py); admin endpoints stay on Basic Auth
  at the reverse proxy
"""
import json
import re
import time
import logging
from urllib.parse import unquote
from pathlib import Path
from contextlib import asynccontextmanager

import bcrypt
from fastapi import FastAPI, Request, Response, Header, HTTPException, Depends
from fastapi.exceptions import RequestValidationError
from fastapi.exception_handlers import request_validation_exception_handler
from fastapi.responses import JSONResponse
from fastapi.responses import FileResponse, HTMLResponse, RedirectResponse

from server.models import ScanPayload, ScanResponse
from server.storage import ScanStorage
from server.ratelimit import RateLimiter
from server.target_watch import TargetWatchPayload, TargetWatchStore
from server.attacks import (
    AttackPayload, AttackStore, MAX_BATCH as ATTACK_MAX_BATCH, RETENTION_DAYS as ATTACK_RETENTION_DAYS,
    ALLIANCE_WINDOW_MS as ATTACK_ALLIANCE_WINDOW_MS,
)
from server.watchlist import WatchlistPayload, WatchlistStore, ClaimNotFound, ClaimForbidden
from server.members import MemberStore, MembershipError, NOT_A_MEMBER
from server.player_keys import (
    AllianceMembershipCheck, EnrollPayload, EnrollmentConfig, PlayerKeyStore, RestorePayload,
    INVALID_CODE, ALLIANCE_NOT_AUTHORIZED, NOT_REGISTERED, INVALID_PLAYER_KEY, ALREADY_REGISTERED,
    KEY_NOT_VALID,
)
from server.web_auth import LoginPayload, SessionStore, SESSION_COOKIE, LOGIN_FAILED
from server.siteinfo import SiteInfo
from server.war import WarAccess, SCAN_MAX_AGE_HOURS as WAR_SCAN_MAX_AGE_HOURS, overview as war_overview, sector_of
from server.layouts import build_layouts

# ─── Config ──────────────────────────────────────────────────────────

CONFIG_DIR = Path("/app/config")
DATA_DIR = Path("/app/data")
KEYS_FILE = CONFIG_DIR / "keys.json"
ENROLLMENT_FILE = CONFIG_DIR / "enrollment.json"
MAX_PAYLOAD_BYTES = 64 * 1024
MAX_SCAN_AGE_S = 3600
STATIC_DIR = Path(__file__).parent / "static"

# ─── Logging ─────────────────────────────────────────────────────────

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S",
)
log = logging.getLogger("shockr-alliance")

# ─── Key store ───────────────────────────────────────────────────────

class KeyStore:
    """API key store with bcrypt hashed keys, scoped per alliance."""

    def __init__(self, path: Path):
        self.keys: dict[str, str] = {}
        self.path = path
        self.load()

    def load(self):
        if not self.path.exists():
            log.warning("No keys file at %s — no API keys loaded", self.path)
            return
        with open(self.path) as f:
            self.keys = json.load(f)
        log.info("Loaded %d alliance key(s)", len(self.keys))

    def verify(self, raw_key: str) -> str | None:
        """Verify a raw API key. Returns alliance_id if valid, None otherwise."""
        for alliance_id, hashed in self.keys.items():
            try:
                if bcrypt.checkpw(raw_key.encode(), hashed.encode()):
                    return alliance_id
            except Exception:
                continue
        return None

    def mask(self, key: str) -> str:
        if len(key) < 4:
            return "***"
        return f"***...{key[-3:]}"

# ─── Globals ─────────────────────────────────────────────────────────

key_store = KeyStore(KEYS_FILE)
storage = ScanStorage(DATA_DIR)
target_watches = TargetWatchStore()
attack_store = AttackStore(DATA_DIR)
watchlist = WatchlistStore(DATA_DIR)
member_store = MemberStore(DATA_DIR / "members.jsonl")
player_keys = PlayerKeyStore(DATA_DIR / "player_keys.jsonl")
membership_check = AllianceMembershipCheck()
enrollment = EnrollmentConfig(ENROLLMENT_FILE)
post_limiter = RateLimiter(max_requests=10, window_seconds=1)
enroll_limiter = RateLimiter(max_requests=5, window_seconds=3600)
# 5.25.0: key restore is a brute-force target (one bcrypt check per call) - same strict budget
restore_limiter = RateLimiter(max_requests=5, window_seconds=3600)
get_limiter = RateLimiter(max_requests=30, window_seconds=1)
login_limiter = RateLimiter(max_requests=10, window_seconds=60)
sessions = SessionStore(player_keys)
site_info = SiteInfo(CONFIG_DIR)
war_access = WarAccess(DATA_DIR / "alliance" / "war-whitelist.json")


@asynccontextmanager
async def lifespan(app: FastAPI):
    log.info("Shockr Alliance Server starting")
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    try:
        attack_store.prune()
    except Exception as e:
        log.warning("Attacks: prune at startup failed: %s", e)
    yield
    log.info("Shockr Alliance Server stopping")


# ─── App ─────────────────────────────────────────────────────────────

app = FastAPI(
    title="Shockr Alliance Server",
    version="0.1.0",
    docs_url=None,
    redoc_url=None,
    openapi_url=None,
    lifespan=lifespan,
)

# ─── Validation errors (422) ────────────────────────────────────────

# Body excerpt logged with a rejected target-watch POST (enough to see the
# fields; the payload holds no secrets - auth travels in headers).
VALIDATION_LOG_BODY_CHARS = 500


@app.exception_handler(RequestValidationError)
async def log_validation_error(request: Request, exc: RequestValidationError):
    """Same 422 response as FastAPI's default, but a rejected target-watch POST
    is logged with the failing fields and the body, so it is visible WHICH
    field the userscript got wrong (5.6.1: it answered a constant 422)."""
    path = request.url.path
    if path.endswith("/api/target-watch") or path.endswith("/api/attack") or path.endswith("/api/watchlist"):
        fields = "; ".join(
            f"{'.'.join(str(p) for p in e.get('loc', ()))}: {e.get('msg')} (got {e.get('input')!r})"
            for e in exc.errors()
        )
        body = exc.body
        if isinstance(body, (bytes, bytearray)):
            body = body.decode("utf-8", "replace")
        log.warning("%s 422 from player %s: %s | body: %.*s",
                    path.rsplit("/", 1)[-1],
                    request.headers.get("x-player-id", "?"), fields,
                    VALIDATION_LOG_BODY_CHARS, json.dumps(body, default=str) if not isinstance(body, str) else body)
    return await request_validation_exception_handler(request, exc)


# ─── Middleware ───────────────────────────────────────────────────────

@app.middleware("http")
async def limit_payload_size(request: Request, call_next):
    if request.method == "POST":
        content_length = request.headers.get("content-length")
        if content_length and int(content_length) > MAX_PAYLOAD_BYTES:
            return JSONResponse(status_code=413, content={"detail": "Payload too large"})
    return await call_next(request)

# ─── Dependencies ────────────────────────────────────────────────────

def get_client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


async def verify_api_key(
    request: Request,
    response: Response,
    x_player_key: str = Header("", alias="X-Player-Key"),
    x_alliance_key: str = Header("", alias="X-Alliance-Key"),
    x_player_id: str = Header("", alias="X-Player-Id"),
) -> str:
    """
    X-Player-Key (personal key, must belong to X-Player-Id) first; otherwise
    the shared X-Alliance-Key while the transition period lasts
    (allianceKeyUntil in config/enrollment.json). Returns the storage scope and
    sets request.state.api_key (the key used) and request.state.key_alliance_id
    (in-game alliance id the player key was enrolled with, None for the shared key).
    """
    ip = get_client_ip(request)
    if not post_limiter.allow(ip):
        raise HTTPException(status_code=429, detail="Rate limit exceeded")

    if x_player_key:
        try:
            entry = player_keys.verify(int(x_player_id), x_player_key)
        except ValueError:
            entry = None
        if entry is None:
            log.warning("Invalid player key from %s: player %s, key %s", ip, x_player_id, key_store.mask(x_player_key))
            raise HTTPException(status_code=403, detail=INVALID_PLAYER_KEY)
        request.state.api_key = x_player_key
        request.state.key_alliance_id = entry["allianceId"]
        response.headers["X-Auth-Method"] = "player-key"
        return entry["scope"]

    if not x_alliance_key or not enrollment.alliance_key_allowed():
        raise HTTPException(status_code=403, detail=NOT_REGISTERED)
    alliance_id = key_store.verify(x_alliance_key)
    if alliance_id is None:
        log.warning("Invalid API key from %s: %s", ip, key_store.mask(x_alliance_key))
        raise HTTPException(status_code=403, detail="Invalid API key")
    request.state.api_key = x_alliance_key
    request.state.key_alliance_id = None
    response.headers["X-Auth-Method"] = "alliance-key"
    return alliance_id


async def verify_member(
    request: Request,
    alliance_id: str = Depends(verify_api_key),
    x_player_id: str = Header("", alias="X-Player-Id"),
    x_player_name: str = Header("", alias="X-Player-Name"),
    x_alliance_id: str = Header("", alias="X-Alliance-Id"),
) -> str:
    """
    Membership check on top of the API key: the player (headers from the
    userscript) must be a known member of the same in-game alliance — or is
    registered on the first request with a valid key. A player key must also
    be used from the in-game alliance it was enrolled with. Sets
    request.state.player_id.
    """
    try:
        player_id = int(x_player_id)
        in_game_alliance_id = int(x_alliance_id)
    except ValueError:
        raise HTTPException(status_code=403, detail=NOT_A_MEMBER)
    key_alliance_id = request.state.key_alliance_id
    if key_alliance_id is not None and key_alliance_id != in_game_alliance_id:
        log.warning("Player key of %s used from alliance %s (enrolled with %s)", x_player_id, x_alliance_id, key_alliance_id)
        raise HTTPException(status_code=403, detail=NOT_A_MEMBER)
    player_name = unquote(x_player_name).strip()[:50]
    try:
        member_store.check(player_id, player_name, in_game_alliance_id, request.state.api_key)
    except MembershipError as e:
        log.warning("Membership rejected from %s: player %s alliance %s", get_client_ip(request), x_player_id, x_alliance_id)
        raise HTTPException(status_code=403, detail=str(e))
    request.state.player_id = player_id
    return alliance_id


async def rate_limit_get(request: Request):
    ip = get_client_ip(request)
    if not get_limiter.allow(ip):
        raise HTTPException(status_code=429, detail="Rate limit exceeded")


# ─── CORS for the two endpoints the GAME PAGE calls that nginx has no CORS
# block for (5.25.0): GET /api/version (update notice) and POST
# /api/enroll/restore (key restore). The other game-page endpoints (/api/scan,
# /api/enroll, /api/attack, ...) get their CORS headers from nginx (docs/
# DEPLOY.md); these two fall under the plain website block and get them here,
# so the deploy needs no nginx change. Do NOT add an nginx CORS block for them
# as well - doubled Access-Control-Allow-Origin headers make the browser
# refuse the response.

GAME_ORIGIN_RE = re.compile(r"^https://([a-z0-9-]+\.)*alliances\.commandandconquer\.com$", re.IGNORECASE)
CORS_MAX_AGE_S = 86400


def game_cors_headers(request: Request) -> dict[str, str]:
    """Allow-Origin for a request from the game's own domains, {} for any other origin."""
    origin = request.headers.get("origin", "")
    if not GAME_ORIGIN_RE.match(origin):
        return {}
    return {"Access-Control-Allow-Origin": origin, "Vary": "Origin"}


def game_json(request: Request, content, status_code: int = 200) -> JSONResponse:
    """JSON response that a game-page fetch may read (error responses too - without the
    header the browser hides the status and the userscript only sees a network error)."""
    return JSONResponse(status_code=status_code, content=content, headers=game_cors_headers(request))

def current_session(request: Request) -> dict | None:
    return sessions.get(request.cookies.get(SESSION_COOKIE))


async def require_session(request: Request) -> dict:
    """Viewer API: a valid website session (cookie), else 401."""
    session = current_session(request)
    if session is None:
        raise HTTPException(status_code=401, detail="Niet ingelogd")
    return session


async def require_war_access(session: dict = Depends(require_session)) -> dict:
    """War API: a session of a player with a leadership role or on the whitelist (server/war.py), else 403."""
    if not war_access.allowed(session["playerId"], player_keys):
        raise HTTPException(status_code=403, detail="No access to the War page")
    return session


def cookie_path(request: Request) -> str:
    """The proxy prefix (X-Forwarded-Prefix, e.g. /shockr) so the cookie is not
    sent to the rest of the domain; '/' when served without a prefix."""
    prefix = request.headers.get("x-forwarded-prefix", "").rstrip("/")
    return (prefix if prefix.startswith("/") else "") + "/"


def is_https(request: Request) -> bool:
    proto = request.headers.get("x-forwarded-proto", request.url.scheme)
    return proto.split(",")[0].strip() == "https"

# ─── Website login (session cookie) ──────────────────────────────────

@app.post("/api/login")
async def post_login(payload: LoginPayload, request: Request):
    ip = get_client_ip(request)
    if not login_limiter.allow(ip):
        raise HTTPException(status_code=429, detail="Te veel inlogpogingen — probeer het over een minuut opnieuw")
    result = sessions.login(payload.playerName, payload.apiKey)
    if result is None:
        log.warning("Website login failed from %s: player %r", ip, payload.playerName[:50])
        return JSONResponse(status_code=401, content={"error": LOGIN_FAILED})
    token, session = result
    log.info("Website login: %s (%d) from %s", session["playerName"], session["playerId"], ip)
    response = JSONResponse({"status": "ok", "playerName": session["playerName"]})
    response.set_cookie(
        SESSION_COOKIE, token, max_age=sessions.ttl, path=cookie_path(request),
        httponly=True, secure=is_https(request), samesite="lax",
    )
    return response


@app.post("/api/logout")
async def post_logout(request: Request):
    sessions.logout(request.cookies.get(SESSION_COOKIE))
    # Relative: /shockr/api/logout -> /shockr/login, whatever the proxy prefix
    response = RedirectResponse("../login", status_code=303)
    response.delete_cookie(SESSION_COOKIE, path=cookie_path(request),
                           httponly=True, secure=is_https(request), samesite="lax")
    return response


@app.get("/api/me")
async def get_me(session: dict = Depends(require_session)):
    return {"playerName": session["playerName"], "playerId": session["playerId"],
            "warAccess": war_access.allowed(session["playerId"], player_keys)}

# ─── Enrollment (per-player keys) ────────────────────────────────────

@app.post("/api/enroll")
async def post_enroll(payload: EnrollPayload, request: Request):
    """No auth header: the enrollment code (config/enrollment.json) is the auth."""
    ip = get_client_ip(request)
    if not enroll_limiter.allow(ip):
        raise HTTPException(status_code=429, detail="Too many enrollment attempts — try again later")
    if not enrollment.check_code(payload.enrollmentCode):
        log.warning("Enrollment with invalid code from %s: player %d alliance %d", ip, payload.playerId, payload.allianceId)
        raise HTTPException(status_code=403, detail=INVALID_CODE)
    if payload.allianceId not in enrollment.alliance_ids:
        log.warning("Enrollment for unauthorized alliance %d from %s: player %d", payload.allianceId, ip, payload.playerId)
        raise HTTPException(status_code=403, detail=ALLIANCE_NOT_AUTHORIZED)
    # Checked after the code: only alliance members can learn whether a player is registered
    if payload.replace is False and payload.playerId in player_keys.players:
        raise HTTPException(status_code=409, detail=ALREADY_REGISTERED)

    scope = enrollment.scope
    if not scope:
        scope = next(iter(key_store.keys)) if len(key_store.keys) == 1 else str(payload.allianceId)
    player_key = player_keys.enroll(payload.playerId, payload.playerName.strip()[:50], payload.allianceId, scope,
                                    role=payload.role)
    return {"status": "ok", "playerKey": player_key}


@app.options("/api/enroll/restore")
async def options_enroll_restore(request: Request):
    """CORS preflight for the game page (POST with a JSON body)."""
    headers = game_cors_headers(request)
    if not headers:
        raise HTTPException(status_code=403, detail="Origin not allowed")
    headers.update({
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": str(CORS_MAX_AGE_S),
    })
    return Response(status_code=204, headers=headers)


@app.post("/api/enroll/restore")
async def post_enroll_restore(payload: RestorePayload, request: Request):
    """5.25.0: put an existing key back after the browser lost it. The key itself is
    the auth: it must match the stored bcrypt hash of that playerId. Nothing is
    issued or changed on success; a miss is always the same 403, whether the
    player is unknown, revoked or the key is wrong (no enumeration)."""
    ip = get_client_ip(request)
    if not restore_limiter.allow(ip):
        log.warning("Key restore rate limit hit from %s (player %d)", ip, payload.playerId)
        return game_json(request, {"detail": "Too many restore attempts — try again later"}, 429)
    entry = player_keys.verify(payload.playerId, payload.key.strip())
    if entry is None:
        log.warning("Key restore refused from %s: player %d", ip, payload.playerId)
        return game_json(request, {"detail": KEY_NOT_VALID}, 403)
    log.info("Key restored: %s (%d)", entry.get("playerName") or "?", payload.playerId)
    return game_json(request, {"status": "ok", "playerId": payload.playerId})


@app.delete("/api/enroll/{player_id}", dependencies=[Depends(rate_limit_get)])
async def delete_enroll(player_id: int):
    """Revoke a player key (admin — Basic Auth at the reverse proxy)."""
    if not player_keys.revoke(player_id):
        raise HTTPException(status_code=404, detail="Player not registered")
    return {"status": "ok", "playerId": player_id}


@app.get("/api/members", dependencies=[Depends(rate_limit_get)])
async def get_members():
    """Registered players with last activity (admin — Basic Auth at the reverse proxy)."""
    members = []
    for entry in player_keys.list():
        seen = member_store.members.get(entry["playerId"])
        members.append({**entry, "lastSeen": seen["lastSeen"] if seen else None})
    members.sort(key=lambda m: m["playerName"].lower())
    return {"members": members, "count": len(members)}

# ─── POST: receive scan ──────────────────────────────────────────────

@app.post("/api/scan")
async def post_scan(
    payload: ScanPayload,
    request: Request,
    alliance_id: str = Depends(verify_member),
    x_alliance_id: str = Header("", alias="X-Alliance-Id"),
):
    now_ms = int(time.time() * 1000)
    if abs(now_ms - payload.timestamp) > MAX_SCAN_AGE_S * 1000:
        raise HTTPException(status_code=400, detail="Scan timestamp too old or too far in the future")

    if payload.allianceMembers:
        # Auto-revoke (5.17.0): before storing, so a duplicate scan still delivers the list.
        # X-Alliance-Id was already validated (and matched to a player key's alliance) by verify_member.
        membership_check.check_alliance_membership(player_keys, int(x_alliance_id), request.state.player_id,
                                                   payload.allianceMembers)

    stored = storage.store(alliance_id, payload)
    if not stored:
        return ScanResponse(status="duplicate", city_id=payload.city_id)

    log.info("Scan stored: alliance=%s world=%d city=%d", alliance_id, payload.world_id, payload.city_id)
    return ScanResponse(status="ok", city_id=payload.city_id)

# ─── GET: list bases ─────────────────────────────────────────────────

@app.get("/api/bases", dependencies=[Depends(rate_limit_get), Depends(require_session)])
async def get_bases(
    world_id: int | None = None,
    min_level: float | None = None,
    max_age_hours: int = 168,
):
    bases = storage.list_bases(world_id=world_id, min_level=min_level, max_age_hours=max_age_hours)
    return {"bases": bases, "count": len(bases)}

# ─── GET: base detail ────────────────────────────────────────────────

@app.get("/api/base/{city_id}", dependencies=[Depends(rate_limit_get), Depends(require_session)])
async def get_base(city_id: int, world_id: int | None = None):
    detail = storage.get_base(city_id, world_id=world_id)
    if detail is None:
        raise HTTPException(status_code=404, detail="Base not found")
    return detail

# ─── GET: base layouts (/layouts) ───────────────────────────────────

LAYOUTS_MAX_AGE_HOURS = 168


@app.get("/api/layouts", dependencies=[Depends(rate_limit_get)])
async def get_layouts(worldId: int | None = None, maxAgeHours: int = LAYOUTS_MAX_AGE_HOURS,
                      session: dict = Depends(require_session)):
    """
    Layouts page (website session): the scans of the player's own storage
    scope in one world (no worldId: the highest world id with scans) with
    layout metrics, loot, CP and attack status (server/layouts.py), plus the
    player's own scanned bases for the base dropdown.
    """
    entry = player_keys.players.get(session["playerId"]) or {}
    scope = entry.get("scope")
    worlds = storage.scope_worlds(scope) if scope else []
    world_id = worldId if worldId is not None else (worlds[-1] if worlds else None)
    now_ms = int(time.time() * 1000)
    if world_id is None:
        return {"worlds": worlds, "worldId": None, "serverTime": now_ms, "ownBases": [], "bases": []}
    max_age = max(1, min(maxAgeHours, LAYOUTS_MAX_AGE_HOURS))
    records = storage.latest_scans(scope, world_id, max_age)
    own = [{"cityId": r["city_id"], "name": r.get("name", ""), "x": r["x"], "y": r["y"], "faction": r.get("faction")}
           for r in records if r.get("owner_id") == session["playerId"] and r.get("faction") in (1, 2)]
    bases = build_layouts(records, attack_store.rows(world_id, scope=scope),
                          watchlist.active(world_id, scope=scope), session["playerId"])
    return {"worlds": worlds, "worldId": world_id, "serverTime": now_ms,
            "ownBases": sorted(own, key=lambda b: b["name"].lower()), "bases": bases}

# ─── Target Watch (in-memory, 10 min TTL) ───────────────────────────

@app.post("/api/target-watch")
async def post_target_watch(
    payload: TargetWatchPayload,
    request: Request,
    alliance_id: str = Depends(verify_member),
):
    if payload.playerId != request.state.player_id:
        raise HTTPException(status_code=403, detail=NOT_A_MEMBER)
    target_watches.add(alliance_id, payload)
    return {"ok": True}


@app.get("/api/target-watch/{world_id}/{target_id}")
async def get_target_watchers(
    world_id: int,
    target_id: int,
    alliance_id: str = Depends(verify_member),
):
    return {"watchers": target_watches.get_watchers(alliance_id, world_id, target_id)}


@app.get("/api/target-watch/{world_id}")
async def get_world_target_watches(
    world_id: int,
    alliance_id: str = Depends(verify_member),
):
    return {"targets": target_watches.get_world(alliance_id, world_id)}


@app.get("/api/targets", dependencies=[Depends(rate_limit_get), Depends(require_session)])
async def get_targets_dashboard():
    """Dashboard data: all worlds with active watches (viewer, website session)."""
    return {
        "serverTime": int(time.time()),
        "ttl": target_watches.ttl,
        "worlds": target_watches.all_worlds(),
    }

# ─── Attack Tracker (won attacks on FG targets) ─────────────────────

@app.post("/api/attack")
async def post_attack(
    payload: AttackPayload | list[AttackPayload],
    request: Request,
    alliance_id: str = Depends(verify_member),
    x_player_name: str = Header("", alias="X-Player-Name"),
):
    """One attack, or a batch (the userscript sends what it buffered, max 50)."""
    items = payload if isinstance(payload, list) else [payload]
    if len(items) > ATTACK_MAX_BATCH:
        raise HTTPException(status_code=400, detail=f"At most {ATTACK_MAX_BATCH} attacks per request")
    player_id = request.state.player_id
    player_name = unquote(x_player_name).strip()[:50] or str(player_id)
    counts = {"ok": 0, "duplicate": 0, "stale": 0}
    unclaimed = []
    # 5.33.0: the attacker's current alliance role (War page access) - the newest attack's
    role = next((i.playerRole for i in sorted(items, key=lambda i: i.timestamp, reverse=True) if i.playerRole), None)
    if role:
        player_keys.set_role(player_id, role)
    for item in items:
        result = attack_store.add(item, player_id, player_name, alliance_id)
        counts[result] += 1
        if result == "ok":
            log.info("Attack stored: %s world=%d %s L%g @ %d:%d%s", player_name, item.worldId,
                     item.targetType, item.targetLevel, item.targetX, item.targetY, "" if item.won else " (lost)")
            if not item.won:
                continue
            # WatchList hook: a won attack ends the player's own claim on that target
            removed = watchlist.on_attack(item.worldId, player_id, item.targetX, item.targetY, item.timestamp)
            for claim in removed:
                log.info("Watchlist: claim of %s @ %d:%d removed (target defeated)", player_name, item.targetX, item.targetY)
            unclaimed.extend(removed)
    response = {"status": "ok", "stored": counts["ok"], "duplicates": counts["duplicate"], "stale": counts["stale"]}
    if unclaimed:
        response["unclaimed"] = unclaimed   # read by the userscript's WatchList hook
    return response


@app.get("/api/attacks", dependencies=[Depends(rate_limit_get), Depends(require_session)])
async def get_attacks(
    worldId: int | None = None,
    days: int = 7,
    since: int | None = None,
    player: str | None = None,
    type: str | None = None,
    result: str = "won",
    sector: int | None = None,
    xMin: int | None = None,
    xMax: int | None = None,
    yMin: int | None = None,
    yMax: int | None = None,
):
    """
    Dashboard data (website session). Period: `since` (ms epoch, e.g. local
    midnight for "today") or else the last `days` days, never more than the
    retention. No worldId: the world with the most recent attack.
    5.33.0: result won (default, the Attacks page) / lost / all, and an area
    filter: compass sector (server/war.py) and/or coordinate range.
    """
    if result not in ("won", "lost", "all"):
        raise HTTPException(status_code=400, detail="result must be won, lost or all")
    worlds, world_id, now_ms, since_ms = _attack_period(worldId, days, since)
    target_type = (type or "").strip().lower() or None
    if world_id is None:
        return {"worldId": None, "worlds": [], "since": since_ms, "serverTime": now_ms,
                "summary": {"attacks": 0, "players": 0, "lootTib": 0, "lootCrystal": 0, "lootCredits": 0},
                "tunnels": [], "attacks": [], "players": []}
    in_area = _area_filter(xMin, xMax, yMin, yMax)
    area = None
    if sector is not None or in_area is not None:
        geometry = attack_store.geometry(world_id)
        area = lambda r: ((sector is None or sector_of(r["targetX"], r["targetY"], geometry) == sector)
                          and (in_area is None or in_area(r["targetX"], r["targetY"])))
    data = attack_store.query(world_id, since_ms, player=(player or "").strip() or None, target_type=target_type,
                              result=result, area=area)
    return {**data, "worlds": worlds, "serverTime": now_ms}


@app.get("/api/attacks/summary", dependencies=[Depends(rate_limit_get)])
async def get_attack_summary(
    worldId: int | None = None,
    days: int = 7,
    since: int | None = None,
    player: str | None = None,
    type: str | None = None,
    sector: int | None = None,
    xMin: int | None = None,
    xMax: int | None = None,
    yMin: int | None = None,
    yMax: int | None = None,
    session: dict = Depends(require_war_access),
):
    """
    War page (leadership role or whitelist): the scope's Forgotten targets
    with status open / attacked / destroyed, totals per player, per sector
    and per tunnel (server/war.py). Same period/world rules as GET /api/attacks.
    """
    worlds, world_id, now_ms, since_ms = _attack_period(worldId, days, since)
    base = {"worlds": worlds, "worldId": world_id, "since": since_ms, "serverTime": now_ms}
    if world_id is None:
        return {**base, **war_overview([], since_ms, [], None)}
    entry = player_keys.players.get(session["playerId"]) or {}
    scope = entry.get("scope")
    rows = attack_store.rows(world_id, scope=scope)
    scans = storage.fg_targets(scope, world_id, WAR_SCAN_MAX_AGE_HOURS) if scope else []
    data = war_overview(rows, since_ms, scans, attack_store.geometry(world_id),
                        sector=sector, player=(player or "").strip() or None,
                        target_type=(type or "").strip().lower() or None,
                        area=_area_filter(xMin, xMax, yMin, yMax))
    return {**base, **data}


def _area_filter(x_min: int | None, x_max: int | None, y_min: int | None, y_max: int | None):
    """(x, y) -> inside the coordinate range, or None when no bound is given."""
    if x_min is None and x_max is None and y_min is None and y_max is None:
        return None
    return lambda x, y: ((x_min is None or x >= x_min) and (x_max is None or x <= x_max)
                         and (y_min is None or y >= y_min) and (y_max is None or y <= y_max))


@app.get("/api/attacks/targets", dependencies=[Depends(rate_limit_get), Depends(require_session)])
async def get_attack_targets(
    worldId: int | None = None,
    days: int = 7,
    since: int | None = None,
    player: str | None = None,
    type: str | None = None,
):
    """
    Loot logs (website session): the won attacks grouped per target
    coordinate - count, total and average loot, players, last attack. Same
    period/world/player/type rules as GET /api/attacks; no extra storage.
    """
    worlds, world_id, now_ms, since_ms = _attack_period(worldId, days, since)
    target_type = (type or "").strip().lower() or None
    if world_id is None:
        return {"worldId": None, "worlds": [], "since": since_ms, "serverTime": now_ms,
                "targets": [], "players": []}
    data = attack_store.targets(world_id, since_ms, player=(player or "").strip() or None, target_type=target_type)
    return {**data, "worlds": worlds, "serverTime": now_ms}


def _attack_period(world_id: int | None, days: int, since: int | None) -> tuple[list[int], int | None, int, int]:
    """
    (worlds, world, now, since) for the attack dashboards. Period: `since`
    (ms epoch, e.g. local midnight for "today") or else the last `days` days,
    never more than the retention. No world: the one with the most recent attack.
    """
    worlds = attack_store.worlds()
    world = world_id if world_id is not None else (worlds[0] if worlds else None)
    now_ms = int(time.time() * 1000)
    floor_ms = now_ms - ATTACK_RETENTION_DAYS * 86400 * 1000
    since_ms = since if since is not None else now_ms - max(1, min(days, ATTACK_RETENTION_DAYS)) * 86400 * 1000
    return worlds, world, now_ms, max(since_ms, floor_ms)

@app.get("/api/attacks/alliance")
async def get_alliance_attacks(
    worldId: int,
    request: Request,
    own: int | None = None,
    destroyed: bool = False,
    alliance_id: str = Depends(verify_member),
    x_player_key: str = Header("", alias="X-Player-Key"),
):
    """
    Userscript (X-Player-Key, Map Labels ⚔): the won attacks of the caller's
    own alliance in one world over the last 24 h - player name, target and
    time only. Loot stays behind the website login (GET /api/attacks).

    5.58.0 (McvTimer): `own`=N returns {"own": {days, attacks, credits, rp}}
    instead: totals of the caller's OWN won attacks of the last N days. Only
    with a personal key - the shared alliance key does not prove who asks.
    On this path because nginx has a CORS block for it already.

    5.59.0 (CampTracker, who caused a respawn): `destroyed`=1 returns
    {"destroyed": [...], "serverTime": ms} instead: what the caller's alliance
    destroyed in the last 15 minutes. serverTime corrects the PC clock.
    """
    if destroyed:
        return {"destroyed": attack_store.alliance_destroyed(worldId, alliance_id), "serverTime": int(time.time() * 1000)}
    if own is not None:
        if not x_player_key:
            return {"own": None}
        days = max(1, min(own, ATTACK_RETENTION_DAYS))
        return {"own": attack_store.own_loot(worldId, request.state.player_id, days)}
    since_ms = int(time.time() * 1000) - ATTACK_ALLIANCE_WINDOW_MS
    return {"attacks": attack_store.alliance_recent(worldId, alliance_id, since_ms)}

# ─── WatchList (claims on FG targets, 24 h) ─────────────────────────

@app.post("/api/watchlist")
async def post_watchlist(
    payload: WatchlistPayload,
    request: Request,
    alliance_id: str = Depends(verify_member),
    x_player_name: str = Header("", alias="X-Player-Name"),
):
    """Userscript: claim / unclaim / unclaim_all / list (server/watchlist.py)."""
    player_id = request.state.player_id
    player_name = unquote(x_player_name).strip()[:50] or str(player_id)
    world_id = payload.worldId

    if payload.action == "list":
        return {"status": "ok", "serverTime": int(time.time() * 1000),
                "claims": watchlist.active(world_id, scope=alliance_id)}
    if payload.action == "claim":
        result = watchlist.claim(world_id, alliance_id, player_id, player_name, payload.targetX, payload.targetY,
                                 payload.targetLevel, payload.targetType, force=payload.force)
        if result["status"] != "conflict":
            log.info("Watchlist: %s %s %s L%g @ %d:%d (world %d)%s", player_name, result["status"],
                     payload.targetType, payload.targetLevel, payload.targetX, payload.targetY, world_id,
                     " [force]" if result["others"] else "")
        return {**result, "serverTime": int(time.time() * 1000)}
    if payload.action == "unclaim":
        removed = watchlist.unclaim(world_id, player_id, payload.targetX, payload.targetY)
    else:
        removed = watchlist.unclaim(world_id, player_id)
    if removed:
        log.info("Watchlist: %s removed %d claim(s) (world %d)", player_name, len(removed), world_id)
    return {"status": "ok", "removed": removed}


@app.get("/api/watchlist", dependencies=[Depends(rate_limit_get)])
async def get_watchlist(worldId: int | None = None, session: dict = Depends(require_session)):
    """Website: active claims of a world (no worldId: the world with the most recent claim)."""
    worlds = watchlist.worlds()
    world_id = worldId if worldId is not None else (worlds[0] if worlds else None)
    claims = watchlist.active(world_id) if world_id is not None else []
    return {
        "worldId": world_id,
        "worlds": worlds,
        "serverTime": int(time.time() * 1000),
        "ttl": watchlist.ttl,
        "me": session["playerId"],
        "claims": claims,
        "players": sorted({c["playerName"] for c in claims}, key=str.lower),
    }


def _delete_claim(claim_id: str, player_id: int | None, actor: str) -> dict:
    try:
        claim = watchlist.delete(claim_id, player_id)
    except ClaimNotFound:
        raise HTTPException(status_code=404, detail="Claim not found")
    except ClaimForbidden:
        raise HTTPException(status_code=403, detail="Not your claim")
    log.info("Watchlist: claim %s of %s @ %d:%d deleted by %s", claim_id, claim["playerName"],
             claim["targetX"], claim["targetY"], actor)
    return {"status": "ok", "claim": claim}


@app.delete("/api/watchlist/{claim_id}", dependencies=[Depends(rate_limit_get)])
async def delete_watchlist_claim(claim_id: str, session: dict = Depends(require_session)):
    """Website: a player deletes one of their OWN claims."""
    return _delete_claim(claim_id, session["playerId"], session["playerName"])


@app.delete("/api/admin/watchlist/{claim_id}", dependencies=[Depends(rate_limit_get)])
async def admin_delete_watchlist_claim(claim_id: str, session: dict = Depends(require_session)):
    """Admin: delete ANY claim. Basic Auth at the reverse proxy (like /api/members) on
    top of the website session - without that nginx block any logged-in member could
    use this, never an outsider."""
    return _delete_claim(claim_id, None, f"admin ({session['playerName']})")

# ─── Health ──────────────────────────────────────────────────────────

@app.get("/api/health")
async def health():
    return {"status": "ok", "keys_loaded": len(key_store.keys), "player_keys": len(player_keys.players)}

# ─── Site info (/info page + version footer) ────────────────────────
# config/version.json, announcements.json, roadmap.json, plugins.json - re-read on change,
# no restart (server/siteinfo.py).

@app.get("/api/version", dependencies=[Depends(rate_limit_get)])
async def get_version(request: Request):
    """Public on purpose: the footer also shows on the login page. Version
    number + date + short changelog + `important` only, no player or alliance data.
    5.25.0: also read by the userscript (lib/update-check.js) for the in-game
    "new version available" notice - hence the CORS header for the game origin."""
    return game_json(request, site_info.version())


@app.get("/api/announcements", dependencies=[Depends(rate_limit_get), Depends(require_session)])
async def get_announcements():
    """Active announcements only - the banner on every page except /info and /login."""
    return {"announcements": site_info.announcements()}


@app.get("/api/info", dependencies=[Depends(rate_limit_get), Depends(require_session)])
async def get_info():
    return {
        "version": site_info.version(),
        "announcements": site_info.announcements(),
        "roadmap": site_info.roadmap(),
        "plugins": site_info.plugins(),
    }

# ─── Pages (website session; no session -> login) ──────────────────

# Pages and their scripts change together on every release. Without an explicit
# Cache-Control the browser caches FileResponses heuristically (from
# Last-Modified) and kept a pre-5.34 i18n.js under the new layouts.html - every
# ly* key rendered raw. no-cache = always revalidate (cheap 304 via ETag).
NO_CACHE = {"Cache-Control": "no-cache"}

def page(request: Request, name: str, login_url: str):
    if current_session(request) is None:
        return RedirectResponse(login_url, status_code=303)
    return FileResponse(STATIC_DIR / name, headers=NO_CACHE)


@app.get("/login")
async def login_page():
    return FileResponse(STATIC_DIR / "login.html", headers=NO_CACHE)

# Public page scripts (no data in them; the login page needs i18n.js before a session exists)
PUBLIC_SCRIPTS = {"session.js", "i18n.js", "footer.js", "announcements.js"}


@app.get("/static/{name}")
async def static_script(name: str):
    if name not in PUBLIC_SCRIPTS:
        raise HTTPException(status_code=404, detail="Not found")
    return FileResponse(STATIC_DIR / name, media_type="text/javascript", headers=NO_CACHE)

@app.get("/")
async def index(request: Request):
    return page(request, "index.html", "login")

@app.get("/targets")
async def targets_page(request: Request):
    return page(request, "targets.html", "login")

@app.get("/attacks")
async def attacks_page(request: Request):
    return page(request, "attacks.html", "login")

@app.get("/loot")
async def loot_page(request: Request):
    return page(request, "loot.html", "login")

@app.get("/watchlist")
async def watchlist_page(request: Request):
    return page(request, "watchlist.html", "login")

WAR_DENIED_HTML = """<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Shockr War</title>
<style>body{background:#1a1a1a;color:#ccc;font-family:'Segoe UI',Tahoma,sans-serif;font-size:14px;padding:40px 20px}
h1{font-size:18px;color:#e0e0e0;margin-bottom:10px}a{color:#4fc3f7}</style></head><body>
<h1>War Tracker</h1><p>This page is for the alliance leadership (Commander-in-Chief, Second Commander,
Officer). Ask your CIC if you need access.</p><p><a href="./">Back to the dashboard</a></p></body></html>"""


@app.get("/war")
async def war_page(request: Request):
    """Checked on every load: role or whitelist may have changed since login."""
    session = current_session(request)
    if session is None:
        return RedirectResponse("login", status_code=303)
    if not war_access.allowed(session["playerId"], player_keys):
        return HTMLResponse(WAR_DENIED_HTML, status_code=403)
    return FileResponse(STATIC_DIR / "war.html", headers=NO_CACHE)

@app.get("/layouts")
async def layouts_page(request: Request):
    return page(request, "layouts.html", "login")

@app.get("/info")
async def info_page(request: Request):
    return page(request, "info.html", "login")
