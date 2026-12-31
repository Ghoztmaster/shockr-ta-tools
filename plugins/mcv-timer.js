// Shockr TA Tools - Copyright (C) 2026 Ghozt [SoO]
// SPDX-License-Identifier: GPL-3.0-or-later
// Free software under the GNU General Public License v3 or later; see LICENSE. No warranty.
/**
 * mcv-timer.js — progress to the next MCV (new base) in a small movable panel.
 *
 * Off by default — `/st plugin enable mcv-timer`; `/st mcv` shows / hides the
 * panel. Same content as MaelstromTools' "Next MCV" window (NetquiK mod; own
 * implementation, facts = game API):
 *   Credits: current / needed, %, estimated time ("1d.04:30"), or OK
 *   RP:      current / needed, %, or OK
 * Green = enough, red = not yet. The ▾/▸ button switches between the extended
 * and the compact view (one or two short lines); the choice is kept in
 * `mcvtimer.compact`, the position (drag the header) in McvTimer.x / .y —
 * both in the Shockr config, which lives in localStorage.
 * Refreshes every 10 s, as MaelstromTools.
 *
 * Expected dates (5.58.0), next to the time from credit production alone:
 *   with loot  production + own loot per day: credits and RP of the player's own
 *              won attacks of the last WINDOW_DAYS, from the server records
 *              behind the Loot page (GET /api/attacks/alliance?own=, personal
 *              key only; attacks get there through AttackTracker)
 *   measured   the real rise of credits and RP over the last WINDOW_DAYS, so
 *              spending counts too. One reading per hour in localStorage
 *              `st-mcv-history-{worldId}-{playerId}`, only while this plugin
 *              runs; shown once the readings span MIN_SPAN_MS. Buying an MCV is
 *              not spending here: its price is taken off the older readings.
 * The slowest of credits and RP decides. RP has no production. The averages
 * used are in the tooltip.
 *
 * Game API:
 *   player = MainData.get_Player()
 *   techId = ClientLib.Base.Tech.GetTechIdFromTechNameAndFaction(ETechName.Research_BaseFound, player.get_Faction())
 *   item   = player.get_PlayerResearch().GetResearchItemFomMdbId(techId)   (sic: "Fom")
 *   next   = item.get_NextLevelInfo_Obj()   — null when every MCV is researched
 *   needed = next.rr[i].c per resource type next.rr[i].t (Gold = credits, ResearchPoints = RP)
 *   have   = player.GetCreditsCount(), player.get_ResearchPoints()
 *   growth = (player.get_Credits().Delta + .ExtraBonusDelta) × MainData.get_Time().get_StepsPerHour()   (credits / hour)
 * NOT VERIFIED LIVE on the current client (taken from MaelstromTools 0.1.5.5 Mod MCV).
 */
import { t, escapeHtml, getLanguage } from '../lib/i18n.js';
import { makeDraggable, loadPosition, clampPosition } from '../lib/drag.js';
import { compact as compactNumber } from '../lib/overview-panel.js';

const PANEL_ID = 'st-mcv-panel';
const REFRESH_MS = 10 * 1000;
const PANEL_WIDTH = 310;
const GREEN = '#92ff7f';
const RED = '#ff8a7f';

const HOUR_MS = 3600 * 1000;
const DAY_MS = 24 * HOUR_MS;
/** Loot and measured averages: over this many days. */
const WINDOW_DAYS = 3;
const SAMPLE_MS = HOUR_MS;
/** Shorter than a day says little: attacks and transports come in daily rhythms. */
const MIN_SPAN_MS = DAY_MS;
const LOOT_REFRESH_MS = 10 * 60 * 1000;
const HISTORY_KEY_PREFIX = 'st-mcv-history-';

/** The game's compact number format (as MaelstromTools), else our own. */
export function fmt(n) {
    try {
        const f = webfrontend.phe.cnc.gui.util.Numbers.formatNumbersCompact;
        if (typeof f === 'function') return f(n);
    } catch { /* fallback */ }
    return compactNumber(n);
}

/** Hours → "1d.04:30" (MaelstromTools' format). */
export function daysFromHours(hours) {
    const d = Math.floor(hours / 24);
    const rest = hours - d * 24;
    const h = Math.floor(rest);
    const m = Math.floor((rest - h) * 60);
    return `${d}d.${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/**
 * Pure: the numbers the panel shows.
 * @returns {{credits: {have, need, pct, ok, hoursLeft: ?number}, rp: {have, need, pct, ok}}}
 */
export function progress({ credits, creditsNeeded, rp, rpNeeded, creditsPerHour }) {
    const part = (have, need) => {
        const pct = need > 0 ? (have / need) * 100 : 100;
        return { have, need, pct, ok: pct >= 100 };
    };
    const c = part(credits, creditsNeeded);
    c.hoursLeft = !c.ok && creditsPerHour > 0 ? (creditsNeeded - credits) / creditsPerHour : null;
    return { credits: c, rp: part(rp, rpNeeded) };
}

/** Read the next MCV from the client: progress(...) input, null = no next MCV, undefined = no data yet. */
export function readMcv() {
    const md = ClientLib.Data.MainData.GetInstance();
    const player = md.get_Player();
    const techId = ClientLib.Base.Tech.GetTechIdFromTechNameAndFaction(ClientLib.Base.ETechName.Research_BaseFound, player.get_Faction());
    const item = player.get_PlayerResearch().GetResearchItemFomMdbId(techId);
    if (!item) return undefined;
    const next = item.get_NextLevelInfo_Obj();
    if (!next) return null;
    const needed = {};
    for (const r of Object.values(next.rr || {})) if (r && r.t > 0) needed[r.t] = r.c;
    const R = ClientLib.Base.EResourceType;
    const cr = player.get_Credits();
    return {
        credits: Number(player.GetCreditsCount()) || 0,
        creditsNeeded: Number(needed[R.Gold]) || 0,
        rp: Number(player.get_ResearchPoints()) || 0,
        rpNeeded: Number(needed[R.ResearchPoints]) || 0,
        creditsPerHour: ((Number(cr.Delta) || 0) + (Number(cr.ExtraBonusDelta) || 0)) * md.get_Time().get_StepsPerHour(),
    };
}

/**
 * Pure: days until both credits and RP are there; the slowest decides.
 * days = null when one of them is short and does not grow. slowest: 'credits' | 'rp'.
 */
export function estimate(m, creditsPerDay, rpPerDay) {
    const days = (have, need, rate) => (have >= need ? 0 : rate > 0 ? (need - have) / rate : Infinity);
    const c = days(m.credits, m.creditsNeeded, creditsPerDay);
    const r = days(m.rp, m.rpNeeded, rpPerDay);
    const max = Math.max(c, r);
    return { days: Number.isFinite(max) ? max : null, slowest: r > c ? 'rp' : 'credits', creditsPerDay, rpPerDay };
}

/**
 * Pure: history {need: [credits, rp], s: [[t, credits, rp], ...]} with this
 * reading added (at most one per SAMPLE_MS). Keeps the window plus one older
 * reading. A changed price = an MCV was bought: the old price comes off the
 * older readings. Returns the same object when nothing changed.
 */
export function addSample(history, m, now) {
    const need = [m.creditsNeeded, m.rpNeeded];
    if (!(m.credits > 0 || m.rp > 0) || !(need[0] > 0)) return history;   // client not loaded yet
    let s = history.s.filter(([time]) => time <= now);
    const old = history.need;
    const bought = !!old && s.length > 0 && (old[0] !== need[0] || old[1] !== need[1]);
    if (bought) s = s.map(([time, c, r]) => [time, c - old[0], r - old[1]]);
    const last = s[s.length - 1];
    if (last && !bought && now - last[0] < SAMPLE_MS) return history;
    s.push([now, Math.round(m.credits), Math.round(m.rp)]);
    const cutoff = now - WINDOW_DAYS * DAY_MS;
    while (s.length > 1 && s[1][0] <= cutoff) s.shift();
    return { need, s };
}

/**
 * Pure: rise per day over the last WINDOW_DAYS (or since the first reading):
 * {creditsPerDay, rpPerDay, spanDays}, or {waitMs} while there is too little.
 * With the game closed at the start of the window the reading there is interpolated.
 */
export function measure(history, m, now) {
    const s = history.s.filter(([time]) => time <= now);
    if (!s.length) return { waitMs: MIN_SPAN_MS };
    const cutoff = now - WINDOW_DAYS * DAY_MS;
    let base = s[0];
    if (base[0] < cutoff) {
        const next = s[1] || [now, m.credits, m.rp];
        const f = (cutoff - base[0]) / (next[0] - base[0]);
        base = [cutoff, base[1] + (next[1] - base[1]) * f, base[2] + (next[2] - base[2]) * f];
    }
    const span = now - base[0];
    if (span < MIN_SPAN_MS) return { waitMs: MIN_SPAN_MS - span };
    const days = span / DAY_MS;
    return { creditsPerDay: (m.credits - base[1]) / days, rpPerDay: (m.rp - base[2]) / days, spanDays: days };
}

function loadHistory(key) {
    try {
        const v = JSON.parse(localStorage.getItem(key) || 'null');
        if (v && Array.isArray(v.need) && Array.isArray(v.s) && v.s.every(x => Array.isArray(x) && x.every(Number.isFinite))) return v;
    } catch { /* start over */ }
    return { need: null, s: [] };
}

/** {worldId, playerId} of the logged-in player, null when unknown. */
function whoAmI() {
    try {
        const md = ClientLib.Data.MainData.GetInstance();
        const worldId = Number(md.get_Server().get_WorldId());
        const playerId = Number(md.get_Player().get_Id());
        return worldId > 0 && playerId > 0 ? { worldId, playerId } : null;
    } catch { return null; }
}

/** 24.4 → "~24d", 0.4 → "~10h". */
export function shortDays(days) {
    return days >= 1 ? `~${Math.round(days)}d` : `~${Math.max(1, Math.round(days * 24))}h`;
}

function dateText(days, now) {
    const opts = { day: 'numeric', month: 'short' };
    if (days > 300) opts.year = 'numeric';
    return new Date(now + days * DAY_MS).toLocaleDateString(getLanguage(), opts);
}

/**
 * Pure: the expected dates as text. `loot` = {days, attacks, credits, rp} from
 * the server or null, `measured` = measure() result or null.
 * @returns {?{line: string, short: string, dates: string, tip: string}} null = the MCV is affordable now
 */
export function expected(m, loot, measured, now) {
    const p = progress(m);
    if (p.credits.ok && p.rp.ok) return null;
    const prodPerDay = m.creditsPerHour * 24;
    const est = { loot: null, measured: null };
    if (loot && loot.attacks > 0) est.loot = estimate(m, prodPerDay + loot.credits / loot.days, loot.rp / loot.days);
    if (measured && measured.waitMs === undefined) est.measured = estimate(m, measured.creditsPerDay, measured.rpPerDay);

    const part = (e, key, none) => t(key, { time: !e ? none : e.days === null ? t('mcvNoGrowth') : shortDays(e.days) });
    const parts = [
        part(est.loot, 'mcvWithLoot', '–'),
        part(est.measured, 'mcvMeasured', '–'),
    ];
    const line = p.credits.hoursLeft === null ? parts
        : [t('mcvProduction', { time: `${Math.floor(p.credits.hoursLeft / 24)}d` }), ...parts];
    const dates = [['mcvWithLoot', est.loot], ['mcvMeasured', est.measured]]
        .filter(([, e]) => e && e.days !== null)
        .map(([key, e]) => t(key, { time: dateText(e.days, now) }));

    const rates = (e) => t('mcvTipRates', { credits: fmt(e.creditsPerDay), rp: fmt(e.rpPerDay) })
        + (e.days === null || e.days > 0 ? ` ${t('mcvTipSlowest', { what: t(e.slowest === 'rp' ? 'mcvRp' : 'mcvCredits') })}` : '');
    const tip = [t('mcvTipProduction', { credits: fmt(prodPerDay) })];
    if (est.loot) {
        tip.push(t('mcvTipLoot', { days: loot.days, n: loot.attacks, credits: fmt(loot.credits / loot.days), rp: fmt(loot.rp / loot.days) }));
        tip.push(`  ${rates(est.loot)}`);
    } else {
        tip.push(t(loot ? 'mcvTipLootNone' : 'mcvTipLootNoServer', { days: WINDOW_DAYS }));
    }
    if (est.measured) {
        tip.push(t('mcvTipMeasured', { days: Math.round(measured.spanDays * 10) / 10 }));
        tip.push(`  ${rates(est.measured)}`);
    } else {
        tip.push(t('mcvTipMeasuredWait', { hours: Math.ceil((measured ? measured.waitMs : MIN_SPAN_MS) / HOUR_MS) }));
    }
    return { line: line.join(' · '), short: parts.join(' · '), dates: dates.join(' · '), tip: tip.join('\n') };
}

/** The expected-dates lines under either view. */
export function renderExpected(x, compact) {
    if (!x) return '';
    if (compact) return `<div>${escapeHtml(x.short)}</div>`;
    return `<div>${escapeHtml(x.line)}</div>`
        + (x.dates ? `<div style="color:#aaa;">${escapeHtml(t('mcvExpected'))} ${escapeHtml(x.dates)}</div>` : '');
}

const span = (color, text) => `<span style="color:${color};">${escapeHtml(text)}</span>`;

/** Extended view: three lines (timer, credits, RP). */
export function renderExtended(p) {
    const c = p.credits;
    const r = p.rp;
    const timer = c.ok
        ? span(GREEN, t('mcvTimerReady'))
        : c.hoursLeft !== null ? escapeHtml(daysFromHours(c.hoursLeft)) : span(RED, t('mcvNoGrowth'));
    const line = (label, x) => `<div>${span(x.ok ? GREEN : RED, label)} `
        + `<span style="color:#ff8f00;">${escapeHtml(fmt(x.have))}</span> / ${escapeHtml(fmt(x.need))}`
        + ` <span style="color:#aaa;">${x.ok ? escapeHtml(t('mcvOk')) : `${Math.floor(x.pct * 10) / 10}%`}</span></div>`;
    return `<div>${escapeHtml(t('mcvTimeLabel'))} ${timer}</div>`
        + line(t('mcvCredits'), c)
        + line(t('mcvRp'), r);
}

/** Compact view: "C$ +1.2M" / "T$ 1d.04:30" and "RP +300k" / "RP @ 45.3%". */
export function renderCompact(p) {
    const c = p.credits;
    const r = p.rp;
    const cLine = c.ok
        ? span(GREEN, `C$ (+${fmt(c.have - c.need)})`)
        : span(RED, `T$ ${c.hoursLeft !== null ? daysFromHours(c.hoursLeft) : t('mcvNoGrowth')}`);
    const rLine = r.ok ? span(GREEN, `RP (+${fmt(r.have - r.need)})`) : span(RED, `RP (@${Math.floor(r.pct * 10) / 10}%)`);
    return `<div>${cLine}</div><div>${rLine}</div>`;
}

export class McvTimer {
    /** Short description for `/st help`. */
    get description() { return t('descMcvTimer'); }

    constructor(config, cli, api = null) {
        this.name = 'McvTimer';
        this.defaultEnabled = false;
        this.config = config;
        this.cli = cli;
        this.api = api;
        this.running = false;
        this._panel = null;
        this._body = null;
        this._toggle = null;
        this._title = null;
        this._timer = null;
        this._hidden = false;
        this._last = undefined;     // last readMcv() result
        this._loot = null;          // {key, at, data}: own loot totals from the server
        this._lootBusy = false;
    }

    async start() {
        this.running = true;
        this._hidden = false;
        this._ensurePanel();
        this.refresh();
        this._timer = setInterval(() => this.refresh(), REFRESH_MS);
        this.cli.register('mcv', () => this.toggleVisible());
    }

    stop() {
        this.running = false;
        if (this._timer) clearInterval(this._timer);
        this._timer = null;
        this.cli.unregister('mcv');
        if (this._panel) this._panel.remove();
        this._panel = null;
    }

    /** One-line status for `/st status`. */
    statusText() {
        if (this._last === null) return t('mcvStatusDone');
        if (!this._last) return t('mcvStatusNoData');
        const p = progress(this._last);
        return t('mcvStatus', { credits: Math.floor(p.credits.pct), rp: Math.floor(p.rp.pct) });
    }

    isCompact() {
        const v = this.config.get('mcvtimer.compact', false);
        return v === true || v === 'true';
    }

    toggleVisible() {
        this._hidden = !this._hidden;
        if (this._panel) this._panel.style.display = this._hidden ? 'none' : 'block';
    }

    toggleCompact() {
        this.config.set('mcvtimer.compact', !this.isCompact());
        this.refresh();
    }

    /** Own loot totals (last answer), asked again every LOOT_REFRESH_MS; null = no personal key or no answer yet. */
    _ownLoot(who, now) {
        if (!who || !this.api || !this.api.isConfigured || this.api.registration !== 'player') return null;
        const key = `${who.worldId}-${who.playerId}`;
        if (!this._loot || this._loot.key !== key) this._loot = { key, at: 0, data: null };
        const slot = this._loot;
        if (!this._lootBusy && now - slot.at >= LOOT_REFRESH_MS) {
            this._lootBusy = true;
            slot.at = now;
            this.api.request('GET', `/api/attacks/alliance?worldId=${who.worldId}&own=${WINDOW_DAYS}`).then((res) => {
                // an older server answers without `own`
                if (!res || !res.own || !(res.own.days > 0)) return;
                slot.data = res.own;
                this._lootBusy = false;
                this.refresh();
            }).catch(() => { /* keep the last totals */ }).finally(() => { this._lootBusy = false; });
        }
        return slot.data;
    }

    /** Store this reading (hourly) and return the measured rise per day. */
    _measured(who, now) {
        if (!who) return null;
        const key = `${HISTORY_KEY_PREFIX}${who.worldId}-${who.playerId}`;
        const before = loadHistory(key);     // read again every time: the game may be open in two tabs
        const history = addSample(before, this._last, now);
        if (history !== before) {
            try { localStorage.setItem(key, JSON.stringify(history)); } catch { /* full / private mode */ }
        }
        return measure(history, this._last, now);
    }

    refresh() {
        if (!this.running || !this._panel) return;
        try {
            this._last = readMcv();
        } catch (err) {
            this._last = undefined;
            console.warn('[ST] McvTimer: read failed', err && err.message);
        }
        const compact = this.isCompact();
        let tip = '';
        this._title.textContent = t('mcvTitle');   // language switch
        this._toggle.textContent = compact ? '▸' : '▾';
        this._toggle.title = t(compact ? 'mcvExpand' : 'mcvCollapse');
        if (this._last === null) {
            this._body.innerHTML = `<div style="color:#aaa;">${escapeHtml(t('mcvAllDone'))}</div>`;
        } else if (!this._last) {
            this._body.innerHTML = `<div style="color:#aaa;">${escapeHtml(t('mcvNoData'))}</div>`;
        } else {
            const p = progress(this._last);
            const now = Date.now();
            const who = whoAmI();
            const x = expected(this._last, this._ownLoot(who, now), this._measured(who, now), now);
            this._body.innerHTML = (compact ? renderCompact(p) : renderExtended(p)) + renderExpected(x, compact);
            if (x) tip = x.tip;
        }
        // on the body, not on the lines: those are replaced every refresh, which would close the tooltip
        if (this._body.title !== tip) this._body.title = tip;
    }

    _ensurePanel() {
        if (this._panel && document.body.contains(this._panel)) return;
        const fallback = { x: Math.max(0, window.innerWidth - PANEL_WIDTH - 20), y: Math.max(0, window.innerHeight - 160) };
        const pos = clampPosition(loadPosition(this.config, 'McvTimer', fallback),
            { w: PANEL_WIDTH, h: 40 }, { w: window.innerWidth, h: window.innerHeight });
        const panel = document.createElement('div');
        panel.id = PANEL_ID;
        panel.style.cssText = `
            position: fixed; left: ${pos.x}px; top: ${pos.y}px; z-index: 9998;
            min-width: 140px; max-width: ${PANEL_WIDTH}px; box-sizing: border-box;
            background: rgba(20, 20, 20, 0.88); color: #ddd;
            border: 1px solid #444; border-radius: 4px;
            font-family: 'Segoe UI', Tahoma, sans-serif; font-size: 12px; line-height: 1.5;
            pointer-events: auto;`;
        const header = document.createElement('div');
        header.style.cssText = 'display:flex;align-items:center;gap:6px;padding:3px 8px;cursor:move;user-select:none;border-bottom:1px solid #333;';
        const title = document.createElement('div');
        title.style.cssText = 'flex:1;color:#fff;font-weight:bold;';
        title.textContent = t('mcvTitle');
        const toggle = document.createElement('div');
        toggle.style.cssText = 'cursor:pointer;color:#999;font-size:13px;line-height:1;';
        toggle.addEventListener('mousedown', (e) => e.stopPropagation());   // not a drag
        toggle.addEventListener('click', () => this.toggleCompact());
        header.append(title, toggle);
        const body = document.createElement('div');
        body.style.cssText = 'padding:4px 8px 6px;white-space:nowrap;';
        panel.append(header, body);
        document.body.appendChild(panel);
        makeDraggable(panel, header, { config: this.config, prefix: 'McvTimer' });
        this._panel = panel;
        this._body = body;
        this._toggle = toggle;
        this._title = title;
    }
}
