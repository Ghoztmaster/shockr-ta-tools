// Shockr TA Tools - Copyright (C) 2026 Ghozt [SoO]
// SPDX-License-Identifier: GPL-3.0-or-later
// Free software under the GNU General Public License v3 or later; see LICENSE. No warranty.
/**
 * attack-tracker.js — log your own attacks on Forgotten targets to the alliance server.
 *
 * On by default; needs api.url + `/st register` (same config as the scanner).
 * Off: `/st plugin disable attack-tracker`.
 *
 * Source: the player's own combat reports, read-only (route
 * verified live 2026-09-10):
 *   GetReportHeaderAll {type: 1}            — own attacks (EPlayerReportType.CombatOffense), newest first
 *     h.i report id · h.t time (ms) · h.tp EReportType (2 = NPCRaid = Forgotten, 1 = PvP)
 *     h.s won · h.ad.cr outcome (1 = target destroyed) · h.obi target city id · h.bi own base id
 *     h.ad.dbl target level · h.ad.dbn target type as text · h.ad.dbx/dby target coords
 *       dbn is NOT the map's ENPCCampType: an infected camp is dbn "10" in a report
 *       but $CampType 7 on the map (verified 2026-12-20, docs/probes/infected-camp-probe.js)
 *   reports.RequestReportData(id) + ReportDelivered event
 *     rep.GetAttackerTotalResourceReceived(EResourceType.Tiberium/Crystal/Gold) — loot
 *     rep.get_DefenderStart/EndHealthPercent() — defender health (§13, verified on defence reports)
 *     rep.GetAttackerTotalResourceReceived(EResourceType.ResearchPoints) — RP gained (§12, verified)
 *     rep.GetAttackerMaxRepairTime() — repair time the attack cost, seconds (§12, verified)
 *       Read from the report, not from the base's current repair time: reports are also
 *       picked up hours/days later (backfill), when the base's RT says nothing about this attack.
 * Never MarkReportsAsRead / DeleteReports / set_IsRead: the inbox is not touched.
 *
 * Logged when tp = NPCRaid (no PvP) and the target is a camp / outpost / base / infected camp
 * (dbn 1-2 camp, 3 outpost, 4 base, 10 infected camp since 5.53.3; fortress/event
 * are skipped; REPORT_CAMP_TYPES in lib/camp-types.js) - won AND,
 * since 5.33.0 (War Tracker), lost. Per attack also: destroyed (cr = 1), the
 * target's city id (matches the LayoutScanner scans: "open" targets on the
 * War page), the CP cost (own base's CalculateAttackCommandPointCostToCoord,
 * computed when logged), the world size (sector) and the own alliance role
 * (War page access). CY/DF % destroyed: no verified report getter yet
 * (docs/probes/war-tracker-probe.js); the server accepts cyPct/dfPct.
 * Chat after each POST: one line per attack, or a count for a backlog.
 *
 * Flow: a poll every POLL_INTERVAL_MS → new won FG reports are fetched one at
 * a time (REQUEST_SPACING_MS apart, ANSWER_TIMEOUT_MS each, MAX_ATTEMPTS, then
 * sent without loot) → the attack goes into a localStorage outbox → flushed
 * as one POST /api/attack with up to POST_BATCH attacks, at most one POST per
 * POST_MIN_INTERVAL_MS. A failed POST keeps the outbox for the next flush.
 *
 * Dedup (localStorage, per world): the last DONE_MAX report ids already put in
 * the outbox; when one is dropped from that list, its time becomes the
 * cutoff and older reports are ignored from then on. A fresh install starts
 * BACKFILL_DAYS back (the server keeps 7 days). The server dedups as well
 * (playerId + target + ±60 s, and the report id), so a re-send is harmless.
 *
 * `/st attacks backfill` (5.53.3): one-off, reads the headers BACKFILL_PAGE at
 * a time down to BACKFILL_MAX deep (or until past BACKFILL_DAYS) and queues
 * every loggable report of the last BACKFILL_DAYS that is not in the done
 * list - the cutoff is ignored, so reports the normal poll skipped (outside
 * the newest HEADER_TAKE, or not loggable in an older version) come in too.
 */
import { t } from '../lib/i18n.js';
import { chatMessage } from '../lib/main.js';
import { readOwnRole } from '../lib/api-client.js';
import { worldGeometry } from '../lib/poi-util.js';
import { REPORT_CAMP_TYPES } from '../lib/camp-types.js';

const POLL_INTERVAL_MS = 2 * 60 * 1000;
const FIRST_POLL_DELAY_MS = 15 * 1000;
const HEADER_TAKE = 50;
/** pollSoon(): wait this long for the report, and at most one extra poll per SOON_MIN_GAP_MS. */
const SOON_DELAY_MS = 3000;
const SOON_MIN_GAP_MS = 30 * 1000;
const REQUEST_SPACING_MS = 1000;
const ANSWER_TIMEOUT_MS = 15 * 1000;
const MAX_ATTEMPTS = 3;
const POST_MIN_INTERVAL_MS = 5000;
const POST_BATCH = 20;
const MAX_POST_FAILURES = 5;
const OUTBOX_MAX = 200;
const DONE_MAX = 100;
const BACKFILL_DAYS = 7;
/** `/st attacks backfill`: headers per request and how deep it reads at most. */
const BACKFILL_PAGE = 50;
const BACKFILL_MAX = 500;
/** More attacks in one POST than this → one "N attacks logged" chat line instead of one per attack. */
const CHAT_MAX_LINES = 3;

const OUTBOX_KEY = 'st-attacks-outbox';
const DONE_KEY_PREFIX = 'st-attacks-done-';     // + worldId → {cutoff, done: [[id, t], ...]}

/** EReportType.NPCRaid — attack on a Forgotten target (1 = Combat = PvP). */
const REPORT_TYPE_NPC_RAID = 2;
/** Report header ad.cr: 1 = the target was destroyed (4/5 = won, target still standing). */
const REPORT_OUTCOME_DESTROYED = 1;

export class AttackTracker {
    /** Short description for `/st help`. */
    get description() { return t('descAttackTracker'); }

    constructor(config, apiClient, cli = null) {
        this.name = 'AttackTracker';
        this.config = config;
        this.api = apiClient;
        this.cli = cli;
        this._backfillBusy = false;
        this.running = false;
        this._pollTimer = null;
        this._firstTimer = null;
        this._flushTimer = null;
        this._soonTimer = null;
        this._soonAt = -Infinity;
        this._listener = false;
        this._pollBusy = false;
        this._pending = [];       // headers still to request, oldest first
        this._inFlight = null;    // {header, attempts, timer}
        this._lastRequestAt = 0;
        this._nextRequestTimer = null;
        this._lastPostAt = 0;
        this._posting = false;
        this._logged = 0;
        /** WatchList hook (set by main.js): called per claim the server removed because this attack was won. */
        this.onUnclaimed = null;
    }

    async start() {
        this.running = true;
        if (this.cli) this.cli.register('attacks', (args) => this.command(args));
        this._firstTimer = setTimeout(() => this.poll(), FIRST_POLL_DELAY_MS);
        this._pollTimer = setInterval(() => this.poll(), POLL_INTERVAL_MS);
    }

    stop() {
        this.running = false;
        if (this.cli) this.cli.unregister('attacks');
        this._backfillBusy = false;
        for (const timer of [this._firstTimer, this._flushTimer, this._nextRequestTimer, this._soonTimer]) {
            if (timer) clearTimeout(timer);
        }
        if (this._pollTimer) clearInterval(this._pollTimer);
        if (this._inFlight && this._inFlight.timer) clearTimeout(this._inFlight.timer);
        this._pollTimer = this._firstTimer = this._flushTimer = this._nextRequestTimer = this._soonTimer = null;
        this._pending = [];
        this._inFlight = null;
        this._pollBusy = false;
    }

    /** One-line status for `/st status`. */
    statusText() {
        if (!this.api.isConfigured) return t('attackTrackerStatusNoServer');
        return t('attackTrackerStatus', { count: this._logged, queued: loadOutbox().length });
    }

    // ─── Reports ─────────────────────────────────────────────────────

    /** Read the newest report headers and queue the new won FG attacks. */
    poll() {
        if (!this.running || this._pollBusy || !this.api.isConfigured) return;
        const util = gameUtil();
        let md, net, worldId;
        try {
            md = ClientLib.Data.MainData.GetInstance();
            net = ClientLib.Net.CommunicationManager.GetInstance();
            worldId = Number(md.get_Server().get_WorldId());
        } catch {
            return;
        }
        if (!util || !worldId || !this._ensureListener(md, util)) return;

        this._pollBusy = true;
        try {
            net.SendSimpleCommand('GetReportHeaderAll',
                { type: 1, skip: 0, take: HEADER_TAKE, sort: 1, ascending: false },
                util.createEventDelegate(ClientLib.Net.CommandResult, this, (ctx, data) => {
                    this._pollBusy = false;
                    this._onHeaders(worldId, Array.isArray(data) ? data : []);
                }), null);
        } catch (e) {
            this._pollBusy = false;
            console.warn('[ST] AttackTracker: GetReportHeaderAll failed', e && e.message);
        }
        this.flush();
    }

    /** A target nearby was destroyed (CampTracker, 5.59.0): maybe by us, so look now instead of at the next poll. */
    pollSoon() {
        const now = Date.now();
        if (!this.running || this._soonTimer || now - this._soonAt < SOON_MIN_GAP_MS) return;
        this._soonAt = now;
        this._soonTimer = setTimeout(() => { this._soonTimer = null; this.poll(); }, SOON_DELAY_MS);
    }

    _onHeaders(worldId, headers) {
        if (!this.running) return;
        this._queue(worldId, headers, loadDone(worldId).cutoff);
    }

    /** Queue the loggable headers newer than `since` that are not done, pending or in flight. Returns the count. */
    _queue(worldId, headers, since) {
        const state = loadDone(worldId);
        const fresh = headers
            .filter(h => isLoggable(h)
                && h.t > since
                && !state.done.some(([id]) => id === h.i)
                && !(this._inFlight && this._inFlight.header.i === h.i)
                && !this._pending.some(p => p.header.i === h.i))
            .sort((a, b) => a.t - b.t);   // oldest first
        for (const h of fresh) this._pending.push({ header: h, worldId, attempts: 0 });
        this._processNext();
        return fresh.length;
    }

    /** `/st attacks backfill`. */
    command(args = []) {
        if ((args[0] || '').toLowerCase() === 'backfill') return this.backfill();
        chatMessage(`[ST] ${t('attacksUsage')}`);
        return null;
    }

    /**
     * One-off deep read: header pages of BACKFILL_PAGE down to BACKFILL_MAX
     * (stops at an empty/short page or once past BACKFILL_DAYS), then every
     * loggable report of the last BACKFILL_DAYS not yet done is queued -
     * the cutoff is ignored. Resolves to {read, queued} or null.
     */
    async backfill() {
        if (!this.running) return null;
        if (!this.api.isConfigured) { chatMessage(`[ST] ${t('attackTrackerStatusNoServer')}`); return null; }
        if (this._backfillBusy) { chatMessage(`[ST] ${t('attacksBackfillBusy')}`); return null; }
        const util = gameUtil();
        let md, net, worldId;
        try {
            md = ClientLib.Data.MainData.GetInstance();
            net = ClientLib.Net.CommunicationManager.GetInstance();
            worldId = Number(md.get_Server().get_WorldId());
        } catch {
            return null;
        }
        if (!util || !worldId || !this._ensureListener(md, util)) return null;

        this._backfillBusy = true;
        chatMessage(`[ST] ${t('attacksBackfillStart', { max: BACKFILL_MAX })}`);
        const since = Date.now() - BACKFILL_DAYS * 86400 * 1000;
        const headers = [];
        try {
            for (let skip = 0; skip < BACKFILL_MAX && this.running; skip += BACKFILL_PAGE) {
                if (skip) await new Promise(r => setTimeout(r, REQUEST_SPACING_MS));
                const page = await requestHeaders(net, util, skip, BACKFILL_PAGE);
                if (!page) break;
                headers.push(...page);
                if (page.length < BACKFILL_PAGE || page.some(h => h.t < since)) break;
            }
        } finally {
            this._backfillBusy = false;
        }
        if (!this.running) return null;
        const queued = this._queue(worldId, headers, since);
        chatMessage(`[ST] ${t('attacksBackfillDone', { read: headers.length, queued })}`);
        return { read: headers.length, queued };
    }

    _ensureListener(md, util) {
        if (this._listener) return true;
        try {
            util.attachNetEvent(md.get_Reports(), 'ReportDelivered', ClientLib.Data.Reports.ReportDelivered,
                this, (rep) => this._onDelivered(rep));
            this._listener = true;
            return true;
        } catch (e) {
            console.warn('[ST] AttackTracker: ReportDelivered listener not attached', e && e.message);
            return false;
        }
    }

    /** Request the next report: one at a time, REQUEST_SPACING_MS apart. */
    _processNext() {
        if (!this.running || this._inFlight || this._nextRequestTimer || !this._pending.length) return;
        const wait = REQUEST_SPACING_MS - (Date.now() - this._lastRequestAt);
        if (wait > 0) {
            this._nextRequestTimer = setTimeout(() => { this._nextRequestTimer = null; this._processNext(); }, wait);
            return;
        }
        const item = this._pending.shift();
        item.attempts++;
        this._inFlight = item;
        this._lastRequestAt = Date.now();
        item.timer = setTimeout(() => this._onTimeout(), ANSWER_TIMEOUT_MS);
        try {
            ClientLib.Data.MainData.GetInstance().get_Reports().RequestReportData(item.header.i);
        } catch (e) {
            clearTimeout(item.timer);
            this._onTimeout();
        }
    }

    /** ReportDelivered also fires when the player opens a report — only ours counts. */
    _onDelivered(rep) {
        const item = this._inFlight;
        let id;
        try { id = rep.get_Id(); } catch { return; }
        if (!item || item.header.i !== id) return;
        clearTimeout(item.timer);
        this._inFlight = null;
        this._commit(item, { ...readLoot(rep), ...readDefenderHealth(rep), repairSeconds: readRepairSeconds(rep) });
        this._processNext();
    }

    _onTimeout() {
        const item = this._inFlight;
        this._inFlight = null;
        if (!item) return;
        if (item.attempts < MAX_ATTEMPTS) {
            this._pending.push(item);
        } else {
            console.warn(`[ST] AttackTracker: report ${item.header.i} not delivered after ${item.attempts} attempts — logged without loot`);
            this._commit(item, { tib: 0, cry: 0, credits: 0 });
        }
        this._processNext();
    }

    /** Outbox first, then the done list: a crash in between can only re-send (server dedups), never lose. */
    _commit(item, report) {
        const attack = buildAttack(item.header, item.worldId, {
            ...report,
            cpCost: cpCostOf(item.header),
            world: worldGeometry(),
            role: readOwnRole(),
        });
        if (!attack) return;
        const outbox = loadOutbox();
        outbox.push({ attack, failures: 0 });
        saveOutbox(outbox.slice(-OUTBOX_MAX));
        markDone(item.worldId, item.header.i, item.header.t);
        this._scheduleFlush();
    }

    // ─── POST ────────────────────────────────────────────────────────

    _scheduleFlush() {
        if (this._flushTimer) return;
        const wait = Math.max(0, POST_MIN_INTERVAL_MS - (Date.now() - this._lastPostAt));
        this._flushTimer = setTimeout(() => { this._flushTimer = null; this.flush(); }, wait);
    }

    /** Send what the outbox holds — one POST, at most one per POST_MIN_INTERVAL_MS. */
    async flush() {
        if (!this.running || this._posting || !this.api.isConfigured) return;
        if (Date.now() - this._lastPostAt < POST_MIN_INTERVAL_MS) {
            this._scheduleFlush();
            return;
        }
        const batch = loadOutbox().slice(0, POST_BATCH);
        if (!batch.length) return;

        this._posting = true;
        this._lastPostAt = Date.now();
        let result = null;
        try {
            result = await this.api.request('POST', '/api/attack', batch.map(e => e.attack));
        } finally {
            this._posting = false;
        }

        const sent = new Set(batch.map(e => attackKey(e.attack)));
        let outbox = loadOutbox();
        if (result) {
            outbox = outbox.filter(e => !sent.has(attackKey(e.attack)));
            for (const { attack: a } of batch) {
                console.log(`[ST] Attack logged: ${a.targetType} lvl ${a.targetLevel} @ ${a.targetX}:${a.targetY}${a.won ? '' : ' (lost)'}`);
            }
            for (const line of chatLines(batch.map(e => e.attack))) chatMessage(`[ST] ${line}`);
            this._logged += batch.length;
            if (this.onUnclaimed && Array.isArray(result.unclaimed)) {
                for (const claim of result.unclaimed) this.onUnclaimed(claim);
            }
        } else {
            // Rejected or unreachable: keep for the next flush; a batch that keeps failing is dropped
            outbox = outbox
                .map(e => (sent.has(attackKey(e.attack)) ? { ...e, failures: (e.failures || 0) + 1 } : e))
                .filter(e => {
                    if ((e.failures || 0) < MAX_POST_FAILURES) return true;
                    console.warn(`[ST] AttackTracker: dropped after ${e.failures} failed POSTs`, e.attack);
                    return false;
                });
        }
        saveOutbox(outbox);
        if (result && outbox.length) this._scheduleFlush();
    }
}

// ─── Pure helpers (exported for the tests) ───────────────────────────

/** Attack (won or lost) on a Forgotten camp/outpost/base/infected camp (tp NPCRaid) with coordinates;
 *  h.ad.dbn (as text) must be in REPORT_CAMP_TYPES (lib/camp-types.js; infected = 10). */
export function isLoggable(h) {
    if (!h || h.i === undefined || h.tp !== REPORT_TYPE_NPC_RAID) return false;
    const ad = h.ad || {};
    return !!REPORT_CAMP_TYPES[parseInt(ad.dbn, 10)] && Number.isFinite(Number(ad.dbx)) && Number.isFinite(Number(ad.dby))
        && typeof h.t === 'number';
}

/**
 * POST body for one attack (AttackPayload in server/attacks.py), or null when
 * the header is not loggable. `d`: {tib, cry, credits} loot, optional
 * defenderHpStart/End, cpCost, rp, repairSeconds, world {width, height, count},
 * role - a missing one is left out of the body.
 */
export function buildAttack(h, worldId, d) {
    if (!isLoggable(h)) return null;
    const ad = h.ad;
    const level = Number(ad.dbl);
    const cr = parseInt(ad.cr, 10);
    const attack = {
        targetType: REPORT_CAMP_TYPES[parseInt(ad.dbn, 10)],
        targetLevel: Number.isFinite(level) && level >= 0 ? level : 0,
        targetX: Math.round(Number(ad.dbx)),
        targetY: Math.round(Number(ad.dby)),
        lootTib: nonNeg(d.tib),
        lootCrystal: nonNeg(d.cry),
        lootCredits: nonNeg(d.credits),
        worldId: Number(worldId),
        timestamp: h.t,
        reportId: h.i,
        won: h.s === true,
    };
    if (Number.isInteger(cr) && cr >= 0) {
        attack.outcome = cr;
        attack.destroyed = cr === REPORT_OUTCOME_DESTROYED;
    }
    if (Number.isInteger(h.obi) && h.obi > 0) attack.targetId = h.obi;
    if (Number.isFinite(d.cpCost) && d.cpCost >= 0) attack.cpCost = Math.round(d.cpCost);
    if (Number.isFinite(d.rp) && d.rp >= 0) attack.rpGained = Math.round(d.rp);
    if (Number.isFinite(d.repairSeconds) && d.repairSeconds >= 0) attack.repairSeconds = Math.round(d.repairSeconds);
    for (const k of ['defenderHpStart', 'defenderHpEnd']) {
        if (Number.isFinite(d[k])) attack[k] = Math.min(100, Math.max(0, Math.round(d[k] * 10) / 10));
    }
    if (d.world) {
        attack.worldWidth = d.world.width;
        attack.worldHeight = d.world.height;
        attack.sectorCount = d.world.count;
    }
    if (d.role) attack.playerRole = d.role;
    return attack;
}

/** Chat lines after a successful POST: one per attack, or one count line for a backlog. */
export function chatLines(attacks) {
    if (attacks.length > CHAT_MAX_LINES) return [t('attackLoggedMany', { n: attacks.length })];
    return attacks.map(a => t(a.won ? 'attackLogged' : 'attackLoggedLost', {
        type: a.targetType.charAt(0).toUpperCase() + a.targetType.slice(1),
        level: Math.floor(a.targetLevel),
        x: a.targetX,
        y: a.targetY,
    }));
}

/** CP cost from the attacking base (h.bi) to the target, as the game computes it now; null when unknown. */
function cpCostOf(h) {
    try {
        const own = ClientLib.Data.MainData.GetInstance().get_Cities().get_AllCities().d[h.bi];
        if (!own) return null;
        const cost = own.CalculateAttackCommandPointCostToCoord(Number(h.ad.dbx), Number(h.ad.dby));
        return Number.isFinite(cost) ? cost : null;
    } catch {
        return null;
    }
}

function readDefenderHealth(rep) {
    const get = (name) => {
        try {
            const v = typeof rep[name] === 'function' ? Number(rep[name]()) : NaN;
            return Number.isFinite(v) ? v : undefined;
        } catch { return undefined; }
    };
    return { defenderHpStart: get('get_DefenderStartHealthPercent'), defenderHpEnd: get('get_DefenderEndHealthPercent') };
}

/** Loot per resource; RP is undefined (left out of the POST) when the enum key or getter is missing. */
function readLoot(rep) {
    const E = ClientLib.Base.EResourceType;
    const get = (name, fallback) => {
        try {
            if (E[name] === undefined) return fallback;
            const v = Number(rep.GetAttackerTotalResourceReceived(E[name]));
            return Number.isFinite(v) ? v : fallback;
        } catch { return fallback; }
    };
    return { tib: get('Tiberium', 0), cry: get('Crystal', 0), credits: get('Gold', 0), rp: get('ResearchPoints', undefined) };
}

/** Repair time this attack cost (seconds), or undefined when the getter is missing. */
function readRepairSeconds(rep) {
    try {
        const v = typeof rep.GetAttackerMaxRepairTime === 'function' ? Number(rep.GetAttackerMaxRepairTime()) : NaN;
        return Number.isFinite(v) ? v : undefined;
    } catch { return undefined; }
}

function nonNeg(v) {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? Math.round(n) : 0;
}

function attackKey(a) {
    return `${a.worldId}:${a.reportId}:${a.targetX}:${a.targetY}:${a.timestamp}`;
}

function gameUtil() {
    if (typeof webfrontend !== 'undefined' && webfrontend.phe && webfrontend.phe.cnc && webfrontend.phe.cnc.Util) return webfrontend.phe.cnc.Util;
    if (typeof phe !== 'undefined' && phe.cnc && phe.cnc.Util) return phe.cnc.Util;
    return null;
}

/** One page of own-attack headers (newest first): the array, or null on an error or after ANSWER_TIMEOUT_MS. */
function requestHeaders(net, util, skip, take) {
    return new Promise((resolve) => {
        const timer = setTimeout(() => resolve(null), ANSWER_TIMEOUT_MS);
        try {
            net.SendSimpleCommand('GetReportHeaderAll',
                { type: 1, skip, take, sort: 1, ascending: false },
                util.createEventDelegate(ClientLib.Net.CommandResult, null, (ctx, data) => {
                    clearTimeout(timer);
                    resolve(Array.isArray(data) ? data : []);
                }), null);
        } catch (e) {
            clearTimeout(timer);
            console.warn('[ST] AttackTracker: GetReportHeaderAll failed', e && e.message);
            resolve(null);
        }
    });
}

function loadOutbox() {
    try {
        const v = JSON.parse(localStorage.getItem(OUTBOX_KEY) || '[]');
        return Array.isArray(v) ? v : [];
    } catch { return []; }
}

function saveOutbox(outbox) {
    try { localStorage.setItem(OUTBOX_KEY, JSON.stringify(outbox)); } catch { /* full / private mode */ }
}

/** {cutoff, done} for a world; a fresh install starts BACKFILL_DAYS back. */
export function loadDone(worldId) {
    try {
        const v = JSON.parse(localStorage.getItem(DONE_KEY_PREFIX + worldId) || 'null');
        if (v && Array.isArray(v.done) && typeof v.cutoff === 'number') return v;
    } catch { /* fall through */ }
    return { cutoff: Date.now() - BACKFILL_DAYS * 86400 * 1000, done: [] };
}

/** Remember a report id; past DONE_MAX the oldest goes and its time becomes the cutoff. */
export function markDone(worldId, id, time) {
    const state = loadDone(worldId);
    if (!state.done.some(([d]) => d === id)) state.done.push([id, time]);
    state.done.sort((a, b) => a[1] - b[1]);
    while (state.done.length > DONE_MAX) {
        const [, dropped] = state.done.shift();
        state.cutoff = Math.max(state.cutoff, dropped);
    }
    try { localStorage.setItem(DONE_KEY_PREFIX + worldId, JSON.stringify(state)); } catch { /* not remembered */ }
}
