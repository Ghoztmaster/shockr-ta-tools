"""Alliance Attack Tracker (server/attacks.py + routes in main.py).

Run: python -m pytest tests/test_attacks.py
"""
import json

import pytest
from fastapi.testclient import TestClient

import server.main as main
from server.attacks import AttackPayload, AttackStore, cluster_attacks
from server.members import MemberStore
from server.player_keys import PlayerKeyStore
from server.ratelimit import RateLimiter
from server.web_auth import SessionStore

NOW = 1_791_607_000.0          # s
NOW_MS = int(NOW * 1000)


class Clock:
    def __init__(self, t=NOW):
        self.t = t

    def __call__(self):
        return self.t


def attack(**kw):
    data = {"targetType": "outpost", "targetLevel": 18, "targetX": 84, "targetY": 293,
            "lootTib": 120000, "lootCrystal": 85000, "lootCredits": 42000,
            "worldId": 477, "timestamp": NOW_MS - 60_000}
    data.update(kw)
    return data


def store_with(clock=None, path=None):
    return AttackStore(path, clock=clock or Clock())


# ─── Store: validation, dedup, retention ────────────────────────────

def test_payload_only_fg_target_types():
    for t in ("camp", "outpost", "base", "infected", " Camp "):
        AttackPayload(**attack(targetType=t))
    for t in ("player", "fortress", ""):
        with pytest.raises(ValueError):
            AttackPayload(**attack(targetType=t))


def test_dedup_same_player_target_within_60s():
    s = store_with()
    assert s.add(AttackPayload(**attack()), 164, "GhoztMasters", "SoO") == "ok"
    assert s.add(AttackPayload(**attack(timestamp=NOW_MS - 60_000 + 59_000)), 164, "GhoztMasters", "SoO") == "duplicate"
    # More than 60 s apart, another player, or another target: separate attacks
    assert s.add(AttackPayload(**attack(timestamp=NOW_MS - 60_000 + 61_000)), 164, "GhoztMasters", "SoO") == "ok"
    assert s.add(AttackPayload(**attack()), 200, "OzookerO", "SoO") == "ok"
    assert s.add(AttackPayload(**attack(targetX=85)), 164, "GhoztMasters", "SoO") == "ok"


def test_dedup_report_id_wins_over_time_window():
    s = store_with()
    assert s.add(AttackPayload(**attack(reportId=1)), 164, "G", "SoO") == "ok"
    # Same report again, even with another timestamp: duplicate
    assert s.add(AttackPayload(**attack(reportId=1, timestamp=NOW_MS - 3_600_000)), 164, "G", "SoO") == "duplicate"
    # Two real attacks on the same target 20 s apart: two reports, both kept
    assert s.add(AttackPayload(**attack(reportId=2, timestamp=NOW_MS - 40_000)), 164, "G", "SoO") == "ok"


def test_stale_and_future_rejected():
    s = store_with()
    assert s.add(AttackPayload(**attack(timestamp=NOW_MS - 31 * 86400 * 1000)), 164, "G", "SoO") == "stale"
    assert s.add(AttackPayload(**attack(timestamp=NOW_MS + 2 * 3600 * 1000)), 164, "G", "SoO") == "stale"


def test_persist_and_prune_at_startup(tmp_path):
    clock = Clock()
    s = AttackStore(tmp_path, clock=clock)
    s.add(AttackPayload(**attack(timestamp=NOW_MS - 29 * 86400 * 1000)), 164, "G", "SoO")
    s.add(AttackPayload(**attack(timestamp=NOW_MS - 1000, targetX=10)), 164, "G", "SoO")
    path = tmp_path / "attacks" / "477.jsonl"
    rows = [json.loads(l) for l in path.read_text().splitlines()]
    assert {"playerId", "playerName", "scope", "receivedAt"} <= set(rows[0])
    assert rows[0]["playerName"] == "G" and rows[0]["scope"] == "SoO"

    # Two days later the first record is past the 30-day retention
    clock.t += 2 * 86400
    restarted = AttackStore(tmp_path, clock=clock)
    assert restarted.prune() == 1
    rows = [json.loads(l) for l in path.read_text().splitlines()]
    assert [r["targetX"] for r in rows] == [10]
    assert len(restarted.query(477, 0)["attacks"]) == 1


# ─── Tunnel clustering ──────────────────────────────────────────────

def row(x, y, player="A", ts=NOW_MS, tib=100, level=18):
    return {"targetX": x, "targetY": y, "playerId": hash(player) % 1000, "playerName": player,
            "timestamp": ts, "targetLevel": level, "targetType": "camp",
            "lootTib": tib, "lootCrystal": 10, "lootCredits": 1}


def test_cluster_radius_10():
    rows = [row(85, 290), row(85, 290), row(84, 293, "B"), row(92, 296, "B"),   # tunnel 1 (all <= 10 from 85:290)
            row(73, 305), row(70, 310, "C")]                                    # 73:305 is 21 fields away
    clusters = cluster_attacks(rows)
    assert [c["attacks"] for c in clusters] == [4, 2]
    first = clusters[0]
    assert first["players"] == 2
    assert first["lootTib"] == 400
    assert [(p["playerName"], p["attacks"]) for p in first["contributors"]] == [("A", 2), ("B", 2)]
    assert (first["minLevel"], first["maxLevel"]) == (18, 18)
    # Label = attack-weighted mean position
    assert (first["x"], first["y"]) == (86, 292)


def test_cluster_never_wider_than_radius_from_its_centre():
    # A chain 0, 8, 16, 24 on one line: single-linkage would make one cluster
    rows = [row(100, 100), row(100, 100), row(108, 100), row(116, 100), row(124, 100)]
    clusters = cluster_attacks(rows)
    # 100:100 (most attacked) is the first centre and takes 108; 116 is 16 away
    # and starts the next one, which takes 124
    assert [sorted({a["targetX"] for a in c["attackList"]}) for c in clusters] == [[100, 108], [116, 124]]


def test_known_tunnel_centres_used():
    rows = [row(84, 293), row(80, 297)]
    clusters = cluster_attacks(rows, centers=[{"x": 85, "y": 290, "level": 22}])
    assert len(clusters) == 1
    assert (clusters[0]["x"], clusters[0]["y"], clusters[0]["tunnelLevel"], clusters[0]["known"]) == (85, 290, 22, True)


# ─── Endpoints ──────────────────────────────────────────────────────

@pytest.fixture
def env(monkeypatch, tmp_path):
    clock = Clock()
    keys = PlayerKeyStore(None, clock=clock)
    key = keys.enroll(164, "GhoztMasters", 100, "SoO")
    other = keys.enroll(200, "OzookerO", 100, "SoO")
    monkeypatch.setattr(main, "player_keys", keys)
    monkeypatch.setattr(main, "sessions", SessionStore(keys, clock=clock))
    monkeypatch.setattr(main, "member_store", MemberStore(None))
    monkeypatch.setattr(main, "post_limiter", RateLimiter(max_requests=1000, window_seconds=1))
    monkeypatch.setattr(main, "get_limiter", RateLimiter(max_requests=1000, window_seconds=1))
    monkeypatch.setattr(main, "login_limiter", RateLimiter(max_requests=1000, window_seconds=60))
    store = AttackStore(None, clock=lambda: NOW)
    monkeypatch.setattr(main, "attack_store", store)
    monkeypatch.setattr(main.time, "time", lambda: NOW)
    client = TestClient(main.app, base_url="https://testserver")
    return {"client": client, "key": key, "other": other, "store": store}


def headers(pid, name, key):
    return {"X-Player-Key": key, "X-Player-Id": str(pid), "X-Player-Name": name, "X-Alliance-Id": "100"}


def test_post_requires_player_key(env):
    r = env["client"].post("/api/attack", json=attack())
    assert r.status_code == 403
    r = env["client"].post("/api/attack", json=attack(), headers=headers(164, "GhoztMasters", "wrong"))
    assert r.status_code == 403


def test_post_single_and_batch(env):
    c = env["client"]
    h = headers(164, "GhoztMasters", env["key"])
    r = c.post("/api/attack", json=attack(), headers=h)
    assert r.status_code == 200
    assert r.json() == {"status": "ok", "stored": 1, "duplicates": 0, "stale": 0}
    r = c.post("/api/attack", json=[attack(), attack(targetX=90, reportId=5)], headers=h)
    assert r.json()["stored"] == 1 and r.json()["duplicates"] == 1
    # PvP / unknown type is a 422, never stored
    assert c.post("/api/attack", json=attack(targetType="player"), headers=h).status_code == 422
    assert len(env["store"].query(477, 0)["attacks"]) == 2


def test_get_requires_session(env):
    assert env["client"].get("/api/attacks").status_code == 401
    assert env["client"].get("/attacks", follow_redirects=False).status_code == 303


def test_get_dashboard_filters(env):
    c = env["client"]
    c.post("/api/attack", json=[attack(), attack(targetType="camp", targetX=86, targetLevel=17, timestamp=NOW_MS - 2 * 86400 * 1000)],
           headers=headers(164, "GhoztMasters", env["key"]))
    c.post("/api/attack", json=attack(targetX=88), headers=headers(200, "OzookerO", env["other"]))
    assert c.post("/api/login", json={"playerName": "GhoztMasters", "apiKey": env["key"]}).status_code == 200

    data = c.get("/api/attacks", params={"worldId": 477, "days": 7}).json()
    assert data["worlds"] == [477]
    assert data["summary"]["attacks"] == 3 and data["summary"]["players"] == 2
    assert data["players"] == ["GhoztMasters", "OzookerO"]
    assert len(data["tunnels"]) == 1
    assert [p["playerName"] for p in data["tunnels"][0]["contributors"]] == ["GhoztMasters", "OzookerO"]

    assert c.get("/api/attacks", params={"days": 1}).json()["summary"]["attacks"] == 2
    assert c.get("/api/attacks", params={"since": NOW_MS - 3_600_000}).json()["summary"]["attacks"] == 2
    one = c.get("/api/attacks", params={"player": "ozookero"}).json()
    assert one["summary"]["attacks"] == 1
    assert one["players"] == ["GhoztMasters", "OzookerO"]          # dropdown unaffected by the filter
    assert c.get("/api/attacks", params={"type": "camp"}).json()["summary"]["attacks"] == 1


def test_get_without_data(env):
    c = env["client"]
    c.post("/api/login", json={"playerName": "GhoztMasters", "apiKey": env["key"]})
    data = c.get("/api/attacks").json()
    assert data["worldId"] is None and data["tunnels"] == []


# ─── Loot logs: per target coordinate ───────────────────────────────

def test_per_target_groups_on_coordinate():
    s = store_with()
    s.add(AttackPayload(**attack(timestamp=NOW_MS - 3_600_000)), 164, "GhoztMasters", "SoO")
    s.add(AttackPayload(**attack(lootTib=150000, lootCrystal=95000, lootCredits=48000, targetLevel=19,
                                 timestamp=NOW_MS - 60_000)), 200, "delta3dany", "SoO")
    s.add(AttackPayload(**attack(targetX=90, targetY=310, targetType="camp", targetLevel=20,
                                 lootTib=500000, lootCrystal=400000, lootCredits=100000)), 164, "GhoztMasters", "SoO")
    data = s.targets(477, 0)
    assert data["players"] == ["delta3dany", "GhoztMasters"]
    # Highest average loot per attack first: the camp (1M) above the outpost (~270k)
    camp, outpost = data["targets"]
    assert (camp["x"], camp["y"], camp["attackCount"], camp["avgTotal"]) == (90, 310, 1, 1_000_000)
    assert (outpost["x"], outpost["y"], outpost["attackCount"]) == (84, 293, 2)
    assert (outpost["totalTib"], outpost["totalCrystal"], outpost["totalCredits"]) == (270000, 180000, 90000)
    assert (outpost["avgTib"], outpost["avgCrystal"], outpost["avgCredits"]) == (135000, 90000, 45000)
    assert outpost["avgTotal"] == 270000
    # Type/level from the most recent attack; players unique
    assert (outpost["targetType"], outpost["targetLevel"]) == ("outpost", 19)
    assert sorted(outpost["players"]) == ["GhoztMasters", "delta3dany"]
    assert outpost["lastAttackMs"] == NOW_MS - 60_000
    assert outpost["lastAttack"].endswith("Z") and outpost["lastAttack"].startswith("20")
    assert [a["playerName"] for a in outpost["attackList"]] == ["delta3dany", "GhoztMasters"]


def test_per_target_groups_on_city_id():
    s = store_with()
    # Same spot, two cities: the old camp (id 501, level 18) and its respawn (id 502, level 25)
    s.add(AttackPayload(**attack(targetId=501, targetLevel=18, lootTib=100000, lootCrystal=0, lootCredits=0,
                                 timestamp=NOW_MS - 7_200_000)), 164, "GhoztMasters", "SoO")
    s.add(AttackPayload(**attack(targetId=501, targetLevel=18, lootTib=200000, lootCrystal=0, lootCredits=0,
                                 timestamp=NOW_MS - 3_600_000)), 200, "delta3dany", "SoO")
    s.add(AttackPayload(**attack(targetId=502, targetLevel=25, lootTib=900000, lootCrystal=0, lootCredits=0,
                                 timestamp=NOW_MS - 60_000)), 164, "GhoztMasters", "SoO")
    data = s.targets(477, 0)
    by_id = {t["targetId"]: t for t in data["targets"]}
    assert set(by_id) == {501, 502}
    old, new = by_id[501], by_id[502]
    assert (old["x"], old["y"]) == (new["x"], new["y"]) == (84, 293)
    assert (old["attackCount"], old["totalTib"], old["avgTotal"], old["targetLevel"]) == (2, 300000, 150000, 18)
    assert (new["attackCount"], new["totalTib"], new["avgTotal"], new["targetLevel"]) == (1, 900000, 900000, 25)
    assert old["key"] == "id:501" and new["key"] == "id:502"


def test_per_target_without_city_id_falls_back_to_coordinate():
    s = store_with()
    # Records before 5.33.0 carry no targetId: grouped per coordinate, apart from the id-carrying record
    s.add(AttackPayload(**attack(timestamp=NOW_MS - 7_200_000)), 164, "GhoztMasters", "SoO")
    s.add(AttackPayload(**attack(timestamp=NOW_MS - 3_600_000)), 200, "delta3dany", "SoO")
    s.add(AttackPayload(**attack(targetId=777)), 164, "GhoztMasters", "SoO")
    data = s.targets(477, 0)
    rows = {t["key"]: t for t in data["targets"]}
    assert set(rows) == {"pos:84:293", "id:777"}
    assert rows["pos:84:293"]["attackCount"] == 2 and rows["pos:84:293"]["targetId"] is None
    assert rows["id:777"]["attackCount"] == 1


def test_per_target_efficiency_rp_rt_cp():
    s = store_with()
    # Old record (before 5.37.0): no RP / RT, no CP
    s.add(AttackPayload(**attack(timestamp=NOW_MS - 3_600_000)), 164, "GhoztMasters", "SoO")
    s.add(AttackPayload(**attack(lootTib=100000, lootCrystal=50000, lootCredits=50000, rpGained=8614.4,
                                 repairSeconds=4000, cpCost=10)), 200, "delta3dany", "SoO")
    s.add(AttackPayload(**attack(targetX=90, targetY=310)), 164, "GhoztMasters", "SoO")
    data = s.targets(477, 0)
    new = next(t for t in data["targets"] if t["x"] == 84)
    old = next(t for t in data["targets"] if t["x"] == 90)
    assert new["totalRp"] == 8614 and new["totalRepairSeconds"] == 4000 and new["totalCp"] == 10
    assert new["totalAll"] == 120000 + 85000 + 42000 + 100000 + 50000 + 50000 + 8614
    # Only the attack that carries CP / RT counts: (200k + 8614) / 10 CP and / (4000 s / 3600) = per hour RT
    assert new["perCp"] == 20861.4
    assert new["perRt"] == round(208614 / (4000 / 3600), 2)
    # Avg/attack includes RP, consistent with totalAll
    assert new["avgTotal"] == round(new["totalAll"] / 2) and new["avgRp"] == 4307
    assert new["attackList"][0]["rpGained"] == 8614 and new["attackList"][1]["repairSeconds"] is None
    assert (old["totalRp"], old["totalRepairSeconds"], old["totalCp"], old["perCp"], old["perRt"]) == (None,) * 5
    assert old["totalAll"] == 247000


def test_payload_rejects_bad_rp_rt():
    for bad in ({"repairSeconds": -1}, {"repairSeconds": 8 * 86400}, {"rpGained": -5}):
        with pytest.raises(ValueError):
            AttackPayload(**attack(**bad))


def test_get_targets_endpoint(env):
    c = env["client"]
    assert c.get("/api/attacks/targets").status_code == 401
    assert c.get("/loot", follow_redirects=False).status_code == 303
    c.post("/api/attack", json=[attack(), attack(targetType="camp", targetX=86, timestamp=NOW_MS - 2 * 86400 * 1000)],
           headers=headers(164, "GhoztMasters", env["key"]))
    c.post("/api/attack", json=attack(timestamp=NOW_MS - 30_000), headers=headers(200, "OzookerO", env["other"]))
    c.post("/api/login", json={"playerName": "GhoztMasters", "apiKey": env["key"]})

    data = c.get("/api/attacks/targets", params={"worldId": 477, "days": 7}).json()
    assert data["worlds"] == [477] and data["players"] == ["GhoztMasters", "OzookerO"]
    assert {(t["x"], t["y"]): t["attackCount"] for t in data["targets"]} == {(84, 293): 2, (86, 293): 1}
    # Summary over the targets equals the per-attack totals of /api/attacks
    totals = c.get("/api/attacks", params={"worldId": 477, "days": 7}).json()["summary"]
    assert sum(t["attackCount"] for t in data["targets"]) == totals["attacks"]
    assert sum(t["totalTib"] for t in data["targets"]) == totals["lootTib"]

    one = c.get("/api/attacks/targets", params={"player": "ozookero"}).json()
    assert [(t["x"], t["players"]) for t in one["targets"]] == [(84, ["OzookerO"])]
    assert c.get("/api/attacks/targets", params={"days": 1}).json()["targets"][0]["x"] == 84
    assert [t["x"] for t in c.get("/api/attacks/targets", params={"type": "camp"}).json()["targets"]] == [86]
    assert c.get("/loot").status_code == 200


def test_get_targets_without_data(env):
    c = env["client"]
    c.post("/api/login", json={"playerName": "GhoztMasters", "apiKey": env["key"]})
    data = c.get("/api/attacks/targets").json()
    assert data["worldId"] is None and data["targets"] == []


# ─── Alliance attacks for the userscript (Map Labels ⚔) ─────────────

def test_alliance_endpoint_player_key_24h_no_loot(env):
    c = env["client"]
    gh = headers(164, "GhoztMasters", env["key"])
    c.post("/api/attack", json=[attack(), attack(targetX=86, timestamp=NOW_MS - 25 * 3600 * 1000)], headers=gh)
    c.post("/api/attack", json=attack(targetX=88, timestamp=NOW_MS - 30_000), headers=headers(200, "OzookerO", env["other"]))
    # Another alliance (scope) in the same world: never in this alliance's list
    env["store"].add(AttackPayload(**attack(targetX=99)), 300, "Stranger", "OtherAlliance")

    assert c.get("/api/attacks/alliance", params={"worldId": 477}).status_code == 403            # no key
    assert c.get("/api/attacks/alliance", params={"worldId": 477},
                 headers=headers(164, "GhoztMasters", "wrong")).status_code == 403
    r = c.get("/api/attacks/alliance", params={"worldId": 477}, headers=gh)
    assert r.status_code == 200
    data = r.json()["attacks"]
    assert [(a["playerName"], a["targetX"]) for a in data] == [("OzookerO", 88), ("GhoztMasters", 84)]   # 24 h, newest first
    assert set(data[0]) == {"playerName", "targetType", "targetLevel", "targetX", "targetY", "timestamp"}
    assert "loot" not in r.text.lower()
    assert c.get("/api/attacks/alliance", params={"worldId": 478}, headers=gh).json() == {"attacks": []}


def test_alliance_endpoint_own_loot_totals_for_mcv_timer(env):
    c = env["client"]
    gh = headers(164, "GhoztMasters", env["key"])
    day = 24 * 3600 * 1000
    c.post("/api/attack", json=[
        attack(lootCredits=1000, rpGained=50),
        attack(targetX=85, lootCredits=2000, timestamp=NOW_MS - 2 * day),              # no RP sent: counts as 0
        attack(targetX=86, lootCredits=9999, rpGained=9, timestamp=NOW_MS - 4 * day),  # too old
        attack(targetX=87, lootCredits=9999, rpGained=9, won=False),                   # lost: not on the Loot page
    ], headers=gh)
    c.post("/api/attack", json=attack(targetX=88, lootCredits=9999), headers=headers(200, "OzookerO", env["other"]))
    r = c.get("/api/attacks/alliance", params={"worldId": 477, "own": 3}, headers=gh)
    assert r.json() == {"own": {"days": 3, "attacks": 2, "credits": 3000, "rp": 50}}
    assert c.get("/api/attacks/alliance", params={"worldId": 478, "own": 3}, headers=gh).json()["own"]["attacks"] == 0
    assert c.get("/api/attacks/alliance", params={"worldId": 477, "own": 3}).status_code == 403


def test_alliance_endpoint_destroyed_for_camp_tracker(env):
    c = env["client"]
    gh = headers(164, "GhoztMasters", env["key"])
    c.post("/api/attack", json=[
        attack(targetX=84, targetId=11, destroyed=True),
        attack(targetX=85, targetId=12, destroyed=False),                                     # won, still standing
        attack(targetX=86, targetId=13, destroyed=True, timestamp=NOW_MS - 16 * 60 * 1000),   # too old
        attack(targetX=87, targetId=14, destroyed=True, won=False, timestamp=NOW_MS - 30_000),
    ], headers=gh)
    env["store"].add(AttackPayload(**attack(targetX=99, destroyed=True)), 300, "Stranger", "OtherAlliance")
    r = c.get("/api/attacks/alliance", params={"worldId": 477, "destroyed": 1}, headers=gh)
    data = r.json()
    assert [(a["playerName"], a["targetX"], a["targetId"]) for a in data["destroyed"]] == [("GhoztMasters", 87, 14), ("GhoztMasters", 84, 11)]
    assert set(data["destroyed"][0]) == {"playerName", "targetType", "targetX", "targetY", "targetId", "timestamp"}
    assert data["destroyed"][0]["targetType"] == "outpost"
    assert isinstance(data["serverTime"], int)
    assert c.get("/api/attacks/alliance", params={"worldId": 477, "destroyed": 1}).status_code == 403
