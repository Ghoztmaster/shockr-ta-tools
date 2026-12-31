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
 * Match, best first (matchRepop):
 *   1. target: a target that vanished from this client's map in the seconds before the
 *      spawn is in the list (city id, else coordinates). No clocks involved.
 *   2. time, same tunnel: destroyed at most TIME_BEFORE_MS before the spawn, within
 *      TUNNEL_RADIUS fields.
 *   3. time, same sector: only on the last try and only when one player qualifies.
 *   Nothing = no name.
 *
 * Clocks (checked 2026-12-31 on 702 own reports): the report time is the END of the
 * battle in real server time (never later than its receipt, 1.6 s at the closest; 11 to
 * 140 s after the click on attack). The game's client time simply follows the PC clock,
 * so the PC is corrected with `serverTime` from the same answer.
 * NOT VERIFIED LIVE: that a target disappears at that same moment and not at the click.
 * Match 1 allows for either (TARGET_MAX_MS); every match logs its time difference.
 *
 * The name comes later than the line: the attacker's client must report first. So the
 * line is shown at once with an empty span, asked for at RETRY_MS, and filled in the
 * chat DOM. The game re-renders the pane at every message, hence the observer.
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
const MAX_PENDING = 5;
const NAMES_MAX = 50;

/**
 * Pure: the destruction that caused a spawn, or null.
 * @param {{x, y, at: number, gone: Array<{id, x, y}>}} spawn — at: client ms
 * @param {Array<{playerName, targetX, targetY, targetId?, timestamp}>} destroyed
 * @param {{offset?: number, sectorOf?: (x, y) => ?number, last?: boolean}} [opts]
 *   offset: server time − client time in ms
 * @returns {?{playerName: string, by: 'target'|'tunnel'|'sector', deltaMs: number}}
 */
export function matchRepop(spawn, destroyed, { offset = 0, sectorOf = () => null, last = false } = {}) {
    const rows = destroyed.map(d => ({
        d,
        delta: spawn.at + offset - d.timestamp,
        dist: Math.hypot(d.targetX - spawn.x, d.targetY - spawn.y),
    }));
    const pick = (list, by) => {
        if (!list.length) return null;
        const best = list.reduce((a, b) => (Math.abs(b.delta) < Math.abs(a.delta) ? b : a));
        return { playerName: best.d.playerName, by, deltaMs: Math.round(best.delta) };
    };
    const near = (list) => {
        const inTunnel = list.filter(r => r.dist <= TUNNEL_RADIUS);
        return inTunnel.length ? inTunnel : list;
    };
    const target = rows.filter(r => Math.abs(r.delta) <= TARGET_MAX_MS && spawn.gone.some(g => (
        r.d.targetId ? r.d.targetId === g.id : r.d.targetX === g.x && r.d.targetY === g.y)));
    if (target.length) return pick(near(target), 'target');

    const timed = rows.filter(r => r.delta <= TIME_BEFORE_MS && r.delta >= -TIME_AFTER_MS);
    const tunnel = timed.filter(r => r.dist <= TUNNEL_RADIUS);
    if (tunnel.length) return pick(tunnel, 'tunnel');

    if (!last) return null;
    const own = sectorOf(spawn.x, spawn.y);
    if (own === null || own === undefined) return null;
    const sector = timed.filter(r => sectorOf(r.d.targetX, r.d.targetY) === own);
    return new Set(sector.map(r => r.d.playerName)).size === 1 ? pick(sector, 'sector') : null;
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
        this._names = new Map();      // spawn key → player name
        this._observer = null;
        this._asking = null;
    }

    /** Show the spawn line; the name follows when it is known. */
    announce(spawn, html) {
        if (!this.api || !this.api.isConfigured || this._timers.size >= MAX_PENDING) {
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
        const hit = res && matchRepop(spawn, res.destroyed, { offset: res.offset, sectorOf: this.sectorOf, last });
        if (hit) {
            this._timers.delete(key);
            console.log(`[ST] CampTracker: repop at ${spawn.x}:${spawn.y} by ${hit.playerName} (${hit.by}, spawn seen ${(hit.deltaMs / 1000).toFixed(1)} s after the report time)`);
            this._show(key, spawn, html, hit.playerName);
        } else if (last) {
            this._timers.delete(key);
        } else {
            this._schedule(key, spawn, html, n + 1);
        }
    }

    /** {destroyed, offset} from the server, one request at a time; null = no answer or an older server. */
    _ask() {
        if (this._asking) return this._asking;
        const wid = this.worldId();
        if (!wid) return Promise.resolve(null);
        const t0 = Date.now();
        this._asking = Promise.resolve(this.api.request('GET', `/api/attacks/alliance?worldId=${wid}&destroyed=1`))
            .then((res) => (res && Array.isArray(res.destroyed) && Number.isFinite(res.serverTime)
                ? { destroyed: res.destroyed, offset: res.serverTime - (t0 + Date.now()) / 2 } : null))
            .catch(() => null)
            .finally(() => { this._asking = null; });
        return this._asking;
    }

    _show(key, spawn, html, name) {
        this._names.set(key, name);
        if (this._names.size > NAMES_MAX) this._names.delete(this._names.keys().next().value);
        this.fill();
        this._observe();
        // the span never made it into the chat: say it in a line of its own
        if (!spawn.inChat && !this._spans(key).length) this.say(`${html} — ${escapeHtml(name)}`);
    }

    _spans(key) {
        const root = this.chatRoot();
        if (!root) return [];
        return [...root.querySelectorAll('[data-st-repop]')].filter(el => key === undefined || el.getAttribute('data-st-repop') === key);
    }

    /** Put every known name in its span. Only changes what differs, so the observer does not loop. */
    fill() {
        for (const el of this._spans()) {
            const name = this._names.get(el.getAttribute('data-st-repop'));
            if (name !== undefined && el.textContent !== ` — ${name}`) el.textContent = ` — ${name}`;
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
