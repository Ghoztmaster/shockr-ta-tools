"""
Alliance Attack Tracker — attacks on Forgotten targets, per player and per tunnel.

The userscript (plugins/attack-tracker.js) reads the player's own combat
reports and POSTs every attack on a Forgotten camp/outpost/base/infected camp
to POST /api/attack. PvP is filtered out in the userscript; the server only
accepts the FG target types in TARGET_TYPES (infected since 5.53.2).

Won and lost (5.33.0, War Tracker): `won` (report h.s) and `destroyed`
(ad.cr = 1, the target is gone) come with each attack, plus the target's
city id, CP cost, defender health, the world geometry (for the sector) and
the attacker's alliance role. Records from before 5.33.0 hold only won
attacks and none of these fields: a missing `won` reads as True and a
missing `destroyed` as "won = destroyed" (is_destroyed). The Attacks/Loot
pages and Map Labels keep showing won attacks only; the War page
(server/war.py) uses all of them.

Storage: data/attacks/{worldId}.jsonl, one line per attack = the POST data
(optional fields only when sent) + playerId, playerName, scope (storage
scope of the key, like scans) and receivedAt. Records older than RETENTION_DAYS are removed at startup (prune()),
and a POST older than that is not stored at all.

Deduplication: same playerId + targetX + targetY with timestamps at most
DEDUP_WINDOW_MS apart = the same attack (a resent batch, or the same report
picked up twice). When both carry a reportId, an equal reportId is a duplicate
too, and two different reportIds are never merged — two real attacks on the
same target within a minute stay two.

Tunnels: attacks are grouped into clusters of at most TUNNEL_RADIUS fields
around a centre (cluster_attacks). Known tunnel positions can be passed in as
centres; the scan data holds no tunnels yet, so in practice the centres come
from the attacks themselves: the most-attacked target position becomes the
first centre, every position within the radius joins it, the next unassigned
position starts the next one. Distance is Euclidean (as the game's attack
range). The label is the attack-weighted mean of the cluster's positions.

Loot logs (per_target, GET /api/attacks/targets): the same records grouped
per individual target instead of per tunnel - no extra storage. A target is
its city id (targetId): a camp/outpost respawns on the same spot with a new
id and another level/loot, so the coordinate alone would merge two targets.
Records without targetId (before 5.33.0) fall back to the coordinate.

The store keeps each world's records in memory after the first read; that
needs a single uvicorn worker, as in the Dockerfile.
"""
import json
import logging
import math
import os
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Callable

from pydantic import BaseModel, ConfigDict, Field, field_validator

from server.player_keys import PLAYER_ROLES

log = logging.getLogger("shockr-alliance")

TARGET_TYPES = ("camp", "outpost", "base", "infected")
RETENTION_DAYS = 30
DEDUP_WINDOW_MS = 60 * 1000
TUNNEL_RADIUS = 10
MAX_FUTURE_MS = 3600 * 1000
MAX_BATCH = 50
LOOT_MAX = 1e12
REPAIR_MAX_S = 7 * 86400
ALLIANCE_WINDOW_MS = 24 * 3600 * 1000
# The only fields GET /api/attacks/alliance hands out (no loot, no ids)
ALLIANCE_FIELDS = ("playerName", "targetType", "targetLevel", "targetX", "targetY", "timestamp")
# GET /api/attacks/alliance?destroyed=1 (CampTracker, 5.59.0)
DESTROYED_WINDOW_MS = 15 * 60 * 1000
DESTROYED_FIELDS = ("playerName", "targetType", "targetX", "targetY", "targetId", "timestamp")


class AttackPayload(BaseModel):
    """One won attack, as sent by attack-tracker.js (camelCase)."""
    model_config = ConfigDict(extra="ignore")

    targetType: str = Field(max_length=20)
    targetLevel: float = Field(ge=0, le=100)
    targetX: int = Field(ge=0, le=1600)
    targetY: int = Field(ge=0, le=1600)
    lootTib: float = Field(ge=0, le=LOOT_MAX, default=0)
    lootCrystal: float = Field(ge=0, le=LOOT_MAX, default=0)
    lootCredits: float = Field(ge=0, le=LOOT_MAX, default=0)
    worldId: int = Field(ge=1, le=999)
    timestamp: int = Field(gt=0)               # ms epoch, time of the attack
    reportId: int | None = Field(default=None, gt=0)   # optional: game report id, sharper dedup
    # 5.33.0 (War Tracker), all optional: older userscripts send none of them
    won: bool = True                                    # report h.s (older userscripts sent won attacks only)
    outcome: int | None = Field(default=None, ge=0, le=20)       # report ad.cr
    destroyed: bool | None = None                       # ad.cr = 1: the target is gone
    targetId: int | None = Field(default=None, gt=0)    # report obi = the target's city id (as in the scans)
    cpCost: int | None = Field(default=None, ge=0, le=1000)
    defenderHpStart: float | None = Field(default=None, ge=0, le=100)
    defenderHpEnd: float | None = Field(default=None, ge=0, le=100)
    cyPct: float | None = Field(default=None, ge=0, le=100)      # % of the CY destroyed - once the report getter is verified
    dfPct: float | None = Field(default=None, ge=0, le=100)      # % of the DF destroyed - idem
    worldWidth: int | None = Field(default=None, gt=0, le=10000)
    worldHeight: int | None = Field(default=None, gt=0, le=10000)
    sectorCount: int | None = Field(default=None, gt=0, le=64)
    playerRole: str | None = Field(default=None, max_length=20)  # attacker's alliance role: refreshes the key's role, not stored here
    # 5.37.0 (Loot efficiency), optional: report GetAttackerMaxRepairTime() / GetAttackerTotalResourceReceived(ResearchPoints)
    repairSeconds: int | None = Field(default=None, ge=0, le=REPAIR_MAX_S)
    rpGained: float | None = Field(default=None, ge=0, le=LOOT_MAX)

    @field_validator("lootTib", "lootCrystal", "lootCredits")
    @classmethod
    def whole_numbers(cls, v: float) -> int:
        return int(round(v))

    @field_validator("rpGained")
    @classmethod
    def whole_rp(cls, v: float | None) -> int | None:
        return None if v is None else int(round(v))

    @field_validator("targetType")
    @classmethod
    def validate_target_type(cls, v: str) -> str:
        v = v.strip().lower()
        if v not in TARGET_TYPES:
            raise ValueError("targetType must be camp, outpost, base or infected")
        return v

    @field_validator("playerRole")
    @classmethod
    def validate_role(cls, v: str | None) -> str | None:
        if v is None:
            return None
        v = v.strip().lower()
        if v not in PLAYER_ROLES:
            raise ValueError("playerRole must be cic, second, officer or member")
        return v


class AttackStore:
    def __init__(self, data_dir: Path | None, clock: Callable[[], float] = time.time):
        """data_dir None = memory only (tests)."""
        self.dir = data_dir / "attacks" if data_dir is not None else None
        self.clock = clock
        self._worlds: dict[int, list[dict]] = {}

    # ─── Write ───────────────────────────────────────────────────────

    def add(self, payload: AttackPayload, player_id: int, player_name: str, scope: str) -> str:
        """'ok' (stored), 'duplicate' or 'stale' (older than the retention / too far ahead)."""
        now_ms = int(self.clock() * 1000)
        if payload.timestamp < now_ms - RETENTION_DAYS * 86400 * 1000 or payload.timestamp > now_ms + MAX_FUTURE_MS:
            return "stale"
        records = self._load(payload.worldId)
        if any(_same_attack(r, payload, player_id) for r in records):
            return "duplicate"
        record = {k: v for k, v in payload.model_dump().items() if v is not None and k != "playerRole"}
        record.update({
            "playerId": player_id,
            "playerName": player_name,
            "scope": scope,
            "receivedAt": now_ms,
        })
        records.append(record)
        if self.dir is not None:
            self.dir.mkdir(parents=True, exist_ok=True)
            with open(self._file(payload.worldId), "a") as f:
                f.write(json.dumps(record, separators=(",", ":")) + "\n")
        return "ok"

    def prune(self) -> int:
        """Drop records older than RETENTION_DAYS from every world file (startup). Returns the number removed."""
        if self.dir is None or not self.dir.exists():
            return 0
        cutoff = int(self.clock() * 1000) - RETENTION_DAYS * 86400 * 1000
        removed = 0
        for path in self.dir.glob("*.jsonl"):
            if not path.stem.isdigit():
                continue
            records = _read(path)
            keep = [r for r in records if r.get("timestamp", 0) >= cutoff]
            dropped = _line_count(path) - len(keep)
            if dropped:
                tmp = path.with_suffix(".jsonl.tmp")
                with open(tmp, "w") as f:
                    for r in keep:
                        f.write(json.dumps(r, separators=(",", ":")) + "\n")
                os.replace(tmp, path)
                removed += dropped
                log.info("Attacks: pruned %d record(s) from %s, %d kept", dropped, path.name, len(keep))
            self._worlds[int(path.stem)] = keep
        return removed

    # ─── Read ────────────────────────────────────────────────────────

    def worlds(self) -> list[int]:
        """World ids with stored attacks, most recent attack first."""
        ids = set(self._worlds)
        if self.dir is not None and self.dir.exists():
            ids.update(int(p.stem) for p in self.dir.glob("*.jsonl") if p.stem.isdigit())
        latest = {w: max((r["timestamp"] for r in self._load(w)), default=0) for w in ids}
        return sorted((w for w in ids if latest[w]), key=lambda w: latest[w], reverse=True)

    def query(self, world_id: int, since_ms: int, player: str | None = None,
              target_type: str | None = None, tunnels: list[dict] | None = None,
              result: str = "won", area: Callable[[dict], bool] | None = None) -> dict:
        """
        Dashboard data for one world from since_ms on: the attack list (newest
        first), totals, the tunnel clusters and the players seen in the period
        (the player dropdown — unaffected by the player/type filter).
        """
        players, rows = self._filtered(world_id, since_ms, player, target_type, result, area)
        attacks = [_public(r) for r in rows]
        return {
            "worldId": world_id,
            "since": since_ms,
            "summary": _totals(attacks),
            "tunnels": cluster_attacks(attacks, centers=tunnels),
            "attacks": attacks,
            "players": players,
        }

    def targets(self, world_id: int, since_ms: int, player: str | None = None,
                target_type: str | None = None) -> dict:
        """
        Loot logs: the same attacks as query(), grouped per target city id
        (see per_target), plus the players seen in the period (dropdown).
        """
        players, rows = self._filtered(world_id, since_ms, player, target_type)
        return {
            "worldId": world_id,
            "since": since_ms,
            "targets": per_target([_public(r) for r in rows]),
            "players": players,
        }

    def alliance_recent(self, world_id: int, scope: str, since_ms: int) -> list[dict]:
        """
        Userscript (Map Labels ⚔, GET /api/attacks/alliance): the attacks of
        one storage scope (= alliance) from since_ms on, newest first. Only
        player name, target and time - the loot stays behind the website login.
        """
        rows = [r for r in self._load(world_id)
                if r.get("scope") == scope and r.get("timestamp", 0) >= since_ms and r.get("won", True)]
        rows.sort(key=lambda r: r["timestamp"], reverse=True)
        return [{k: r[k] for k in ALLIANCE_FIELDS} for r in rows]

    def alliance_destroyed(self, world_id: int, scope: str) -> list[dict]:
        """
        Userscript (CampTracker, 5.59.0): the targets one storage scope
        destroyed in the last DESTROYED_WINDOW_MS, newest first. No loot.
        """
        since_ms = int(self.clock() * 1000) - DESTROYED_WINDOW_MS
        rows = [r for r in self.rows(world_id, since_ms, scope) if is_destroyed(r)]
        rows.sort(key=lambda r: r["timestamp"], reverse=True)
        return [{k: r.get(k) for k in DESTROYED_FIELDS} for r in rows]

    def own_loot(self, world_id: int, player_id: int, days: int) -> dict:
        """
        Userscript (McvTimer, 5.58.0): totals of one player's own won attacks
        over the last `days` days - the same records as the Loot page.
        """
        since_ms = int(self.clock() * 1000) - days * 86400 * 1000
        rows = [r for r in self._load(world_id) if r.get("playerId") == player_id
                and r.get("timestamp", 0) >= since_ms and r.get("won", True)]
        return {
            "days": days,
            "attacks": len(rows),
            "credits": sum(r.get("lootCredits") or 0 for r in rows),
            "rp": sum(r.get("rpGained") or 0 for r in rows),
        }

    # ─── Internals ───────────────────────────────────────────────────

    def rows(self, world_id: int, since_ms: int = 0, scope: str | None = None) -> list[dict]:
        """Raw records of one world from since_ms on (won and lost), optionally of one scope only."""
        return [r for r in self._load(world_id)
                if r.get("timestamp", 0) >= since_ms and (scope is None or r.get("scope") == scope)]

    def geometry(self, world_id: int) -> dict | None:
        """{width, height, count} of the world from the newest attack that carried it, else None."""
        for r in reversed(self._load(world_id)):
            if r.get("worldWidth") and r.get("worldHeight") and r.get("sectorCount"):
                return {"width": r["worldWidth"], "height": r["worldHeight"], "count": r["sectorCount"]}
        return None

    def _filtered(self, world_id: int, since_ms: int, player: str | None, target_type: str | None,
                  result: str = "won", area: Callable[[dict], bool] | None = None) -> tuple[list[str], list[dict]]:
        """
        (players seen in the period, the period's rows after the player/type/
        result/area filter, newest first). result: "won" (Attacks/Loot pages),
        "lost" or "all"; area: optional row predicate (sector, coordinate range).
        """
        in_period = [r for r in self._load(world_id) if r.get("timestamp", 0) >= since_ms
                     and (result == "all" or r.get("won", True) == (result == "won"))]
        players = sorted({r["playerName"] for r in in_period}, key=str.lower)
        rows = [
            r for r in in_period
            if (not player or r["playerName"].lower() == player.lower())
            and (not target_type or r["targetType"] == target_type)
            and (area is None or area(r))
        ]
        rows.sort(key=lambda r: r["timestamp"], reverse=True)
        return players, rows

    def _file(self, world_id: int) -> Path:
        return self.dir / f"{int(world_id)}.jsonl"

    def _load(self, world_id: int) -> list[dict]:
        if world_id not in self._worlds:
            path = self._file(world_id) if self.dir is not None else None
            self._worlds[world_id] = _read(path) if path is not None and path.exists() else []
        return self._worlds[world_id]


def cluster_attacks(attacks: list[dict], radius: float = TUNNEL_RADIUS,
                    centers: list[dict] | None = None) -> list[dict]:
    """
    Group attacks into tunnel clusters (see the module doc). `centers` are
    known tunnels ({x, y, level?}); positions within `radius` of one join the
    nearest, the rest are clustered automatically. Clusters: most attacks first.
    """
    by_pos: dict[tuple[int, int], list[dict]] = {}
    for a in attacks:
        by_pos.setdefault((a["targetX"], a["targetY"]), []).append(a)

    clusters: list[dict] = []
    for c in centers or []:
        clusters.append({"cx": c["x"], "cy": c["y"], "known": True, "level": c.get("level"), "positions": []})

    def nearest(pos):
        best, best_d = None, None
        for cl in clusters:
            d = math.hypot(pos[0] - cl["cx"], pos[1] - cl["cy"])
            if d <= radius and (best_d is None or d < best_d):
                best, best_d = cl, d
        return best

    # Most-attacked position first, so it becomes the centre; coordinates break ties (deterministic)
    for pos in sorted(by_pos, key=lambda p: (-len(by_pos[p]), p[0], p[1])):
        cl = nearest(pos)
        if cl is None:
            cl = {"cx": pos[0], "cy": pos[1], "known": False, "level": None, "positions": []}
            clusters.append(cl)
        cl["positions"].append(pos)

    result = []
    for cl in clusters:
        rows = [a for pos in cl["positions"] for a in by_pos[pos]]
        if not rows:
            continue
        rows.sort(key=lambda a: a["timestamp"], reverse=True)
        if cl["known"]:
            x, y = cl["cx"], cl["cy"]
        else:
            x = round(sum(a["targetX"] for a in rows) / len(rows))
            y = round(sum(a["targetY"] for a in rows) / len(rows))
        per_player: dict[str, dict] = {}
        for a in rows:
            p = per_player.setdefault(a["playerName"], {"playerName": a["playerName"], "attacks": 0,
                                                         "lootTib": 0, "lootCrystal": 0, "lootCredits": 0})
            p["attacks"] += 1
            for k in ("lootTib", "lootCrystal", "lootCredits"):
                p[k] += a[k]
        levels = [a["targetLevel"] for a in rows]
        result.append({
            "x": x,
            "y": y,
            "known": cl["known"],
            "tunnelLevel": cl["level"],
            "minLevel": min(levels),
            "maxLevel": max(levels),
            **_totals(rows),
            "lastAt": rows[0]["timestamp"],
            "contributors": sorted(per_player.values(), key=lambda p: (-p["attacks"], -p["lootTib"], p["playerName"].lower())),
            "attackList": rows,
        })
    result.sort(key=lambda c: (-c["attacks"], -c["lastAt"]))
    return result


def per_target(attacks: list[dict]) -> list[dict]:
    """
    Loot logs: one summary per target = its city id (targetId); attacks
    without one (records before 5.33.0) are grouped per coordinate instead.
    Two targets on the same spot (a respawn: new id, other level/loot) are
    two rows. `key` identifies the row ("id:<targetId>" or "pos:<x>:<y>").
    Coordinates, type and level come from the most recent attack on it;
    players = unique names, most attacks
    first. Averages are rounded per attack; avgTotal = tib + crystal + credits
    per attack. avgTotal = (tib + crystal + credits + RP) / attacks (5.37.0: with
    RP, consistent with totalAll). `attackList` (newest first) feeds the page's detail rows.
    Order: highest avgTotal first (most lucrative on top).

    Efficiency (5.37.0): totalRp / totalRepairSeconds / totalCp are None when
    no attack on the target carried the field (records before 5.37.0 have no
    RP/RT, before 5.33.0 no CP). totalAll = tib + crystal + credits + RP.
    perCp / perRt divide the total of only the attacks that carry CP / RT by
    their CP sum / RT sum in hours, so old attacks without the field do not skew them.
    """
    by_target: dict[str, list[dict]] = {}
    for a in attacks:
        tid = a.get("targetId")
        key = f"id:{tid}" if tid else f"pos:{a['targetX']}:{a['targetY']}"
        by_target.setdefault(key, []).append(a)

    result = []
    for key, rows in by_target.items():
        rows = sorted(rows, key=lambda a: a["timestamp"], reverse=True)
        n = len(rows)
        counts: dict[str, int] = {}
        for a in rows:
            counts[a["playerName"]] = counts.get(a["playerName"], 0) + 1
        tib = sum(a["lootTib"] for a in rows)
        cry = sum(a["lootCrystal"] for a in rows)
        cred = sum(a["lootCredits"] for a in rows)
        last = rows[0]
        rp = _sum_known(rows, "rpGained")
        rt = _sum_known(rows, "repairSeconds")
        cp = _sum_known(rows, "cpCost")
        result.append({
            "key": key,
            "targetId": last.get("targetId"),
            "x": last["targetX"],
            "y": last["targetY"],
            "targetType": last["targetType"],
            "targetLevel": last["targetLevel"],
            "attackCount": n,
            "players": sorted(counts, key=lambda p: (-counts[p], p.lower())),
            "totalTib": tib,
            "totalCrystal": cry,
            "totalCredits": cred,
            "avgTib": round(tib / n),
            "avgCrystal": round(cry / n),
            "avgCredits": round(cred / n),
            "avgRp": round((rp or 0) / n),
            "avgTotal": round((tib + cry + cred + (rp or 0)) / n),
            "totalRp": rp,
            "totalRepairSeconds": rt,
            "totalCp": cp,
            "totalAll": tib + cry + cred + (rp or 0),
            "perCp": _yield_per(rows, "cpCost"),
            "perRt": _yield_per(rows, "repairSeconds", per=3600),
            "lastAttack": _iso(last["timestamp"]),
            "lastAttackMs": last["timestamp"],
            "attackList": rows,
        })
    result.sort(key=lambda t: (-t["avgTotal"], -t["attackCount"], t["x"], t["y"]))
    return result


def _sum_known(rows: list[dict], key: str) -> int | None:
    """Sum of `key` over the rows that carry it; None when none does."""
    vals = [a[key] for a in rows if a.get(key) is not None]
    return sum(vals) if vals else None


def _yield_per(rows: list[dict], key: str, per: int = 1) -> float | None:
    """(tib + crystal + credits + RP) per `per` units of `key` (per CP; per 3600 RT seconds = per hour), over the rows that carry it; None if no such row or the sum is 0."""
    known = [a for a in rows if a.get(key) is not None]
    spent = sum(a[key] for a in known)
    if not spent:
        return None
    got = sum(a["lootTib"] + a["lootCrystal"] + a["lootCredits"] + (a.get("rpGained") or 0) for a in known)
    return round(got / (spent / per), 2)


def _iso(ms: int) -> str:
    return datetime.fromtimestamp(ms / 1000, tz=timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _same_attack(record: dict, payload: AttackPayload, player_id: int) -> bool:
    if record.get("playerId") != player_id:
        return False
    if payload.reportId is not None and record.get("reportId") is not None:
        return record["reportId"] == payload.reportId
    return (record.get("targetX") == payload.targetX and record.get("targetY") == payload.targetY
            and abs(record.get("timestamp", 0) - payload.timestamp) <= DEDUP_WINDOW_MS)


def is_destroyed(r: dict) -> bool:
    """The attack destroyed the target. Records without `destroyed` (before 5.33.0) were won-only: won = destroyed."""
    d = r.get("destroyed")
    return bool(r.get("won", True)) if d is None else bool(d)


def _public(r: dict) -> dict:
    """What the dashboard gets per attack (no scope / receivedAt / reportId)."""
    return {
        "timestamp": r["timestamp"],
        "playerId": r["playerId"],
        "playerName": r["playerName"],
        "targetType": r["targetType"],
        "targetLevel": r["targetLevel"],
        "targetX": r["targetX"],
        "targetY": r["targetY"],
        "lootTib": r.get("lootTib", 0),
        "lootCrystal": r.get("lootCrystal", 0),
        "lootCredits": r.get("lootCredits", 0),
        "won": r.get("won", True),
        "destroyed": is_destroyed(r),
        "targetId": r.get("targetId"),
        "cpCost": r.get("cpCost"),
        "repairSeconds": r.get("repairSeconds"),
        "rpGained": r.get("rpGained"),
        "defenderHpEnd": r.get("defenderHpEnd"),
        "cyPct": r.get("cyPct"),
        "dfPct": r.get("dfPct"),
    }


def _totals(rows: list[dict]) -> dict:
    return {
        "attacks": len(rows),
        "players": len({r["playerId"] for r in rows}),
        "lootTib": sum(r["lootTib"] for r in rows),
        "lootCrystal": sum(r["lootCrystal"] for r in rows),
        "lootCredits": sum(r["lootCredits"] for r in rows),
    }


def _read(path: Path) -> list[dict]:
    records = []
    try:
        with open(path) as f:
            for line in f:
                line = line.strip()
                if not line:
                    continue
                try:
                    records.append(json.loads(line))
                except json.JSONDecodeError:
                    continue
    except OSError as e:
        log.warning("Attacks: cannot read %s: %s", path, e)
    return records


def _line_count(path: Path) -> int:
    try:
        with open(path) as f:
            return sum(1 for line in f if line.strip())
    except OSError:
        return 0
