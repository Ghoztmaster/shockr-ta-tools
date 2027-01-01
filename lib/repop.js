// Shockr TA Tools - Copyright (C) 2026 Ghozt [SoO]
// SPDX-License-Identifier: GPL-3.0-or-later
// Free software under the GNU General Public License v3 or later; see LICENSE. No warranty.
/**
 * repop.js — who caused a new spawn (5.59.0): the player name behind CampTracker's
 * spawn line, "… verschenen op 191:306 — Ellli4253".
 *
 * Idea (player experience, not documented by the game): TA respawns within about a
 * second after a target is destroyed. So a spawn belongs to the destruction just
 * before it. Destructions come from every member's AttackTracker, through
 * GET /api/attacks/alliance?destroyed=1. Someone without Shockr or from another
 * alliance is never named.
 *
 * Only the same type counts (5.59.2): an outpost respawns as an outpost, a camp as a camp,
 * an infected camp as an infected camp. Seen live: a camp spawn right after a destroyed
 * outpost got that player's name.
 *
 * Candidates, best evidence first (matchRepop):
 *   1. target: a target that vanished from this client's map in the seconds before the
 *      spawn is in the list (city id, else coordinates). No clocks involved.
 *   2. tunnel: destroyed at most TIME_BEFORE_MS before the spawn, within TUNNEL_RADIUS.
 *   3. sector: the same, further away in the same sector. Alone: only on the last try.
 * Rather no name than a wrong one (5.59.1):
 *   one player, by target, every vanished target of this type explained   "Name"
 *   one player, anything less                                "Name?"
 *   two players                                              "Name1? / Name2?"
 *   more, or none                                            nothing
 * One destruction names one spawn (5.59.3): with two spawns and one known destruction only
 * the best match gets the name, always with "?", the other gets none. Seen live: two outposts
 * in the same second both got the same name after one kill.
 * From an alliance leader's experience: (1) who watches their own battle to the end gets
 * the spawn 3-5 s later than others, which TIME_BEFORE_MS covers; (2) two outposts
 * destroyed in the same second are common and sometimes only one respawns; (3) a spawn
 * can fall outside your range, at the other end of the tunnel. So with (2) and (3) even a
 * vanished target need not be the cause: any second candidate makes it a "?".
 *
 * Clocks (checked 2026-12-31 on 702 own reports): the report time is the END of the
 * battle in real server time (never later than its receipt, 1.6 s at the closest; 11 to
 * 140 s after the click on attack). The game's client time simply follows the PC clock,
 * so the PC is corrected with `serverTime` from the same answer.
 * NOT VERIFIED LIVE: that a target disappears at that same moment and not at the click.
 * Match 1 allows for either (TARGET_MAX_MS); every match logs its time difference.
 *
 * The name comes later than the line: the attacker's client must report first. So the
 * line is shown at once with an empty span, and the server is asked at every RETRY_MS.
 * A second candidate may report later, so all tries are used and the text is corrected.
 * The game re-renders the chat pane at every message, hence the observer.
 */
import { escapeHtml } from './i18n.js';

export const TUNNEL_RADIUS = 10;
export const TIME_BEFORE_MS = 10 * 1000;
/** The map update can be a moment earlier than the report time says. */
export const TIME_AFTER_MS = 2 * 1000;
/** Same target: only rules out an older destruction (a battle takes up to about 2.5 minutes). */
export const TARGET_MAX_MS = 3 * 60 * 1000;
/** After the spawn. The last one is past AttackTracker's 2 minute poll. */
const RETRY_MS = [8, 20, 45, 90, 150, 210].map(s => s * 1000);
const MAX_PENDING = 20;
/** Spawns shortly after each other share one answer. */
const ANSWER_MAX_AGE_MS = 5000;
const NAMES_MAX = 50;
/** Later spawns cannot share a destruction with this one. */
const RECENT_MS = 10 * 60 * 1000;

/** Destructions that may belong to this spawn: {d, rank (0 target, 1 tunnel, 2 sector), delta, dist}. */
function candidates(spawn, destroyed, offset, sectorOf) {
    const sector = sectorOf(spawn.x, spawn.y) ?? null;
    const found = [];
    for (const d of destroyed) {
        if (d.targetType !== spawn.type) continue;      // a server before 5.59.2 sends no type: no name
        const delta = spawn.at + offset - d.timestamp;
        const dist = Math.hypot(d.targetX - spawn.x, d.targetY - spawn.y);
        let rank = null;
        if (Math.abs(delta) <= TARGET_MAX_MS && spawn.gone.some(g => isTarget(g, d))) rank = 0;
        else if (delta <= TIME_BEFORE_MS && delta >= -TIME_AFTER_MS) {
            if (dist <= TUNNEL_RADIUS) rank = 1;
            else if (sector !== null && sectorOf(d.targetX, d.targetY) === sector) rank = 2;
        }
        if (rank !== null) found.push({ d, rank, delta, dist });
    }
    return found;
}

const isTarget = (g, d) => g.type === d.targetType
    && (d.targetId ? d.targetId === g.id : d.targetX === g.x && d.targetY === g.y);

/**
 * Pure: who may have caused a spawn (see the top of the file), or null.
 * @param {{id, type: ?string, x, y, at: number, gone: Array<{id, type, x, y}>}} spawn — at: client ms,
 *   type: camp / outpost / base / infected, null = no name
 * @param {Array<{playerName, targetType, targetX, targetY, targetId?, timestamp}>} destroyed
 * @param {{offset?: number, sectorOf?: (x, y) => ?number, last?: boolean, others?: Array}} [opts]
 *   offset: server time − client time in ms; others: the other recent spawns
 * @returns {?{names: string[], sure: boolean, by: 'target'|'tunnel'|'sector', deltaMs: number}}
 */
export function matchRepop(spawn, destroyed, { offset = 0, sectorOf = () => null, last = false, others = [] } = {}) {
    if (!spawn.type) return null;
    const mine = candidates(spawn, destroyed, offset, sectorOf);
    const everyone = new Set(mine.map(c => c.d.playerName));
    if (!everyone.size || everyone.size > 2) return null;

    // One destruction names one spawn: best evidence first, then the nearest. Every spawn
    // gets its own destruction before one gets a second (= two candidates).
    const rivals = others.filter(o => o.id !== spawn.id && o.type === spawn.type);
    const pairs = [
        ...mine.map(c => ({ ...c, s: spawn })),
        ...rivals.flatMap(s => candidates(s, destroyed, offset, sectorOf).map(c => ({ ...c, s }))),
    ].sort((a, b) => a.rank - b.rank || a.dist - b.dist || Math.abs(a.delta) - Math.abs(b.delta) || a.s.id - b.s.id);
    const owner = new Map();
    const served = new Set();
    for (const { d, s } of pairs) {
        if (owner.has(d) || served.has(s)) continue;
        owner.set(d, s);
        served.add(s);
    }
    for (const { d, s } of pairs) if (!owner.has(d)) owner.set(d, s);

    const own = pairs.filter(p => p.s === spawn && owner.get(p.d) === spawn);
    if (!own.length) return null;
    const best = own[0];
    if (best.rank === 2 && !last) return null;
    const contested = pairs.some(p => p.s !== spawn && owner.get(p.d) === spawn);
    const explained = spawn.gone.filter(g => g.type === spawn.type)
        .every(g => mine.some(c => c.rank === 0 && isTarget(g, c.d)));
    return {
        names: [...new Set(own.map(p => p.d.playerName))],
        sure: everyone.size === 1 && best.rank === 0 && explained && !contested,
        by: ['target', 'tunnel', 'sector'][best.rank],
        deltaMs: Math.round(best.delta),
    };
}

/** Why a spawn got no name, for the console: the destructions of its type nearest in time. */
export function missReason(spawn, destroyed, offset = 0) {
    if (destroyed.length && destroyed.every(d => !d.targetType)) return 'the server sends no target type (older than 5.59.2)';
    const near = destroyed.filter(d => d.targetType === spawn.type)
        .map(d => ({ d, delta: spawn.at + offset - d.timestamp }))
        .sort((a, b) => Math.abs(a.delta) - Math.abs(b.delta)).slice(0, 3);
    if (!near.length) return `no destroyed ${spawn.type} reported in the last 15 minutes`;
    return 'nearest reports: ' + near.map(({ d, delta }) =>
        `${d.targetX}:${d.targetY} by ${d.playerName}, spawn seen ${(delta / 1000).toFixed(1)} s after the report time, `
        + `${Math.hypot(d.targetX - spawn.x, d.targetY - spawn.y).toFixed(1)} fields away`).join('; ');
}

/** "Name", "Name?" or "Name1? / Name2?"; '' without a match. */
export function repopText(hit) {
    if (!hit) return '';
    return hit.sure ? hit.names[0] : hit.names.map(n => `${n}?`).join(' / ');
}

export class RepopNames {
    /**
     * @param {{api, say: (html: string) => void, worldId: () => ?number,
     *          sectorOf?: (x, y) => ?number, chatRoot?: () => ?Element}} deps
     */
    constructor({ api, say, worldId, sectorOf, chatRoot = gameChatRoot }) {
        this.api = api;
        this.say = say;
        this.worldId = worldId;
        this.sectorOf = sectorOf;
        this.chatRoot = chatRoot;
        this._timers = new Map();     // spawn key → timer
        this._names = new Map();      // spawn key → text behind the line
        this._recent = [];            // spawns of the last RECENT_MS: one destruction names one of them
        this._observer = null;
        this._asking = null;
        this._answer = null;          // {at, res}
    }

    /** Show the spawn line; the name follows when it is known. */
    announce(spawn, html) {
        this._recent = this._recent.filter(s => spawn.at - s.at <= RECENT_MS).concat(spawn);
        if (!spawn.type || !this.api || !this.api.isConfigured || this._timers.size >= MAX_PENDING) {
            this.say(html);
            return;
        }
        const key = String(spawn.id);
        this.say(`${html}<span data-st-repop="${escapeHtml(key)}"></span>`);
        this._schedule(key, { ...spawn, inChat: this._spans(key).length > 0 }, html, 0);
    }

    stop() {
        for (const timer of this._timers.values()) clearTimeout(timer);
        this._timers.clear();
        this._names.clear();
        this._recent = [];
        if (this._observer) this._observer.disconnect();
        this._observer = null;
    }

    _schedule(key, spawn, html, n) {
        const wait = Math.max(0, spawn.at + RETRY_MS[n] - Date.now());
        this._timers.set(key, setTimeout(() => this._try(key, spawn, html, n), wait));
    }

    async _try(key, spawn, html, n) {
        const timer = this._timers.get(key);
        const last = n === RETRY_MS.length - 1;
        const res = await this._ask();
        if (this._timers.get(key) !== timer) return;     // stopped meanwhile
        if (res) {
            const hit = matchRepop(spawn, res.destroyed, { offset: res.offset, sectorOf: this.sectorOf, last, others: this._recent });
            const text = repopText(hit);
            if (text !== (this._names.get(key) || '')) {
                console.log(`[ST] CampTracker: repop at ${spawn.x}:${spawn.y} by ${text || 'nobody after all (too many candidates, or a better match for another spawn)'}`
                    + (hit ? ` (${hit.by}, spawn seen ${(hit.deltaMs / 1000).toFixed(1)} s after the report time)` : ''));
                this._show(key, text);
            }
        }
        if (!last) {
            this._schedule(key, spawn, html, n + 1);
            return;
        }
        this._timers.delete(key);
        if (!this._names.get(key)) {
            console.log(`[ST] CampTracker: no name for the ${spawn.type} at ${spawn.x}:${spawn.y} — `
                + (res ? missReason(spawn, res.destroyed, res.offset) : 'no usable answer from the server'));
        }
        // the span never made it into the chat: say it in a line of its own
        const text = this._names.get(key);
        if (text && !spawn.inChat && !this._spans(key).length) this.say(`${html} — ${escapeHtml(text)}`);
    }

    /** {destroyed, offset} from the server, one request at a time; null = no answer or an older server. */
    _ask() {
        if (this._asking) return this._asking;
        if (this._answer && Date.now() - this._answer.at < ANSWER_MAX_AGE_MS) return Promise.resolve(this._answer.res);
        const wid = this.worldId();
        if (!wid) return Promise.resolve(null);
        const t0 = Date.now();
        this._asking = Promise.resolve(this.api.request('GET', `/api/attacks/alliance?worldId=${wid}&destroyed=1`))
            .then((res) => (res && Array.isArray(res.destroyed) && Number.isFinite(res.serverTime)
                ? { destroyed: res.destroyed, offset: res.serverTime - (t0 + Date.now()) / 2 } : null))
            .catch(() => null)
            .then((res) => { this._answer = { at: Date.now(), res }; return res; })
            .finally(() => { this._asking = null; });
        return this._asking;
    }

    _show(key, text) {
        this._names.set(key, text);
        if (this._names.size > NAMES_MAX) this._names.delete(this._names.keys().next().value);
        this.fill();
        this._observe();
    }

    _spans(key) {
        const root = this.chatRoot();
        if (!root) return [];
        return [...root.querySelectorAll('[data-st-repop]')].filter(el => key === undefined || el.getAttribute('data-st-repop') === key);
    }

    /** Put every known text in its span. Only changes what differs, so the observer does not loop. */
    fill() {
        for (const el of this._spans()) {
            const text = this._names.get(el.getAttribute('data-st-repop'));
            if (text === undefined) continue;
            const want = text && ` — ${text}`;
            if (el.textContent !== want) el.textContent = want;
        }
    }

    _observe() {
        const root = this.chatRoot();
        if (this._observer || !root || typeof MutationObserver === 'undefined') return;
        this._observer = new MutationObserver(() => this.fill());
        this._observer.observe(root, { childList: true, subtree: true });
    }
}

function gameChatRoot() {
    try { return qx.core.Init.getApplication().getChat().getContentElement().getDomElement(); } catch { return null; }
}
