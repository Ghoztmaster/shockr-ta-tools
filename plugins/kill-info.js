// Shockr TA Tools - Copyright (C) 2026 Ghozt [SoO]
// SPDX-License-Identifier: GPL-3.0-or-later
// Free software under the GNU General Public License v3 or later; see LICENSE. No warranty.
/**
 * kill-info.js — plunder panel for the selected Forgotten base.
 *
 * Toggled with `/st plunder`: shows the loot per resource for each defense
 * unit of the selected Forgotten base in a fixed panel (bottom right).
 * The panel stays until closed via ✕ or another `/st plunder`.
 *
 * Pure GAMEDATA calculation — no polling, no listeners on the game,
 * no obfuscated client functions.
 *
 * Plunder per unit:
 *   gd     = GAMEDATA.units[unit.get_MdbUnitId()]
 *   useLvl = highest non-null key in gd.r <= unit level (else max key)
 *   costs  = gd.r[useLvl].rer (Forgotten) || gd.r[useLvl].rr (GDI/Nod)
 *   t = EResourceType: 1 = Tiberium, 2 = Crystal, 3 = Credits, 6 = Research
 *   (until 5.56.1 crystal was shown as Tib and research as Crystal)
 * Credits and research get a column when the units give any.
 */
import { chatMessage } from '../lib/main.js';
import { t } from '../lib/i18n.js';

const PANEL_ID = 'shockr-killinfo-panel';

/** Loot per resource, by EResourceType; `always` = shown even when it is 0. */
const RESOURCES = [
    { type: 1, key: 'tib', label: 'plunderTib', color: '#8bc34a', always: true },
    { type: 2, key: 'cry', label: 'plunderCrystal', color: '#42a5f5', always: true },
    { type: 3, key: 'cred', label: 'plunderCredits', color: '#ffd54f' },
    { type: 6, key: 'rp', label: 'plunderResearch', color: '#ce93d8' },
];

/** Player factions; everything else is a Forgotten variant. */
const PLAYER_FACTIONS = [1, 2];

/** Plunder cache keyed by `${unitId}:${level}:${forgotten}`. */
const plunderCache = new Map();

export class KillInfo {
    /** Short description for `/st help`. */
    get description() { return t('descKillInfo'); }

    constructor(config, cli) {
        this.name = 'KillInfo';
        this.config = config;
        this.cli = cli;
        this.running = false;
        this._panel = null;
        this._content = null;
    }

    async start() {
        this.running = true;
        this.cli.register('plunder', () => this.toggle());
    }

    stop() {
        this.running = false;
        this.cli.unregister('plunder');
        if (this._panel) {
            this._panel.remove();
            this._panel = null;
            this._content = null;
        }
    }

    /** `/st plunder`: close the panel if open, otherwise show it for the selected FG base. */
    toggle() {
        if (this._isOpen()) {
            this._hide();
            return;
        }

        const city = getSelectedForgottenCity();
        const units = city ? getDefenseUnits(city) : [];
        if (!city || !units.length) {
            chatMessage(`[ST] ${t('plunderSelectFirst')}`);
            return;
        }

        this._ensurePanel();
        this._content.innerHTML = renderPanel(city, units);
        this._panel.style.display = 'block';

        const totals = getTotals(city, units);
        const loot = shownResources(totals).map(r => `${t(r.label)} ${fmt(totals[r.key])}`).join(', ');
        chatMessage(`[ST] ${t('plunderChat', { name: city.get_Name(), level: Math.floor(city.get_LvlBase()), loot })}`);
    }

    _isOpen() {
        return !!this._panel && this._panel.style.display !== 'none';
    }

    _hide() {
        if (this._panel) this._panel.style.display = 'none';
    }

    _ensurePanel() {
        if (this._panel && document.body.contains(this._panel)) return this._panel;

        const panel = document.createElement('div');
        panel.id = PANEL_ID;
        panel.style.cssText = `
            display: none;
            position: fixed;
            right: 0px;
            bottom: 40px;
            z-index: 9999;
            width: 420px;
            box-sizing: border-box;
            background: rgba(20, 20, 20, 0.88);
            color: #ddd;
            border: 1px solid #444;
            border-radius: 4px;
            padding: 8px 10px;
            font-family: 'Segoe UI', Tahoma, sans-serif;
            font-size: 12px;
            pointer-events: auto;
        `;

        const close = document.createElement('div');
        close.textContent = '✕';
        close.title = t('close');
        close.style.cssText = 'position:absolute;top:4px;right:8px;cursor:pointer;color:#999;font-size:13px;line-height:1;';
        close.addEventListener('click', () => this._hide());
        close.addEventListener('mouseenter', () => { close.style.color = '#fff'; });
        close.addEventListener('mouseleave', () => { close.style.color = '#999'; });

        const content = document.createElement('div');
        content.style.paddingRight = '14px';  // keep header clear of ✕

        panel.appendChild(close);
        panel.appendChild(content);
        document.body.appendChild(panel);
        this._panel = panel;
        this._content = content;
        return panel;
    }
}

/**
 * Compute plunder for one unit from GAMEDATA. Cached per (unitId, level).
 * @returns {{ tib: number, cry: number, cred: number, rp: number }|null}
 */
export function getPlunder(unitId, level, forgotten = true) {
    const cacheKey = `${unitId}:${level}:${forgotten ? 1 : 0}`;
    if (plunderCache.has(cacheKey)) return plunderCache.get(cacheKey);

    let result = null;
    const gd = typeof GAMEDATA !== 'undefined' && GAMEDATA.units && GAMEDATA.units[unitId];
    if (gd && gd.r) {
        const keys = Object.keys(gd.r)
            .filter(k => gd.r[k] != null)
            .map(Number)
            .sort((a, b) => a - b);

        if (keys.length) {
            const eligible = keys.filter(k => k <= level);
            const useLvl = eligible.length ? eligible[eligible.length - 1] : keys[keys.length - 1];
            const entry = gd.r[useLvl];
            const costs = forgotten ? (entry.rer || entry.rr) : (entry.rr || entry.rer);

            result = noLoot();
            for (const c of costs || []) {
                const res = RESOURCES.find(r => r.type === c.t);
                if (res) result[res.key] += c.c;
            }
        }
    }

    plunderCache.set(cacheKey, result);
    return result;
}

function noLoot() {
    return Object.fromEntries(RESOURCES.map(r => [r.key, 0]));
}

function addLoot(sum, loot) {
    for (const r of RESOURCES) sum[r.key] += loot[r.key];
}

function sumLoot(loot) {
    return RESOURCES.reduce((s, r) => s + loot[r.key], 0);
}

/** Tib and crystal always, credits and research when there are any. */
function shownResources(totals) {
    return RESOURCES.filter(r => r.always || totals[r.key] > 0);
}

/** Resolve the currently selected world object to a loaded Forgotten city. */
function getSelectedForgottenCity() {
    const md = ClientLib.Data.MainData.GetInstance();
    const cities = md.get_Cities();

    let city = null;
    try {
        const sel = ClientLib.Vis.VisMain.GetInstance().get_SelectedObject();
        if (sel && typeof sel.get_Id === 'function') city = cities.GetCity(sel.get_Id());
    } catch { /* no selection */ }

    if (!city) {
        try { city = cities.get_CurrentCity(); } catch { /* ignore */ }
    }

    if (!city || city.get_IsGhostMode()) return null;
    if (PLAYER_FACTIONS.includes(city.get_CityFaction())) return null;
    return city;
}

/** Defense units of a city as an array of ClientLib unit objects. */
function getDefenseUnits(city) {
    const data = city.get_CityUnitsData();
    if (!data) return [];
    const def = data.$DefenseUnits;
    return def && def.d ? Object.values(def.d) : [];
}

/** Build panel HTML: header, per-unit table (grouped by type+level), totals. */
function renderPanel(city, units) {
    const forgotten = !PLAYER_FACTIONS.includes(city.get_CityFaction());
    const rows = new Map();
    const totals = noLoot();

    for (const unit of units) {
        const id = unit.get_MdbUnitId();
        const level = unit.get_CurrentLevel();
        const plunder = getPlunder(id, level, forgotten);
        if (!plunder) continue;

        const key = `${id}:${level}`;
        let row = rows.get(key);
        if (!row) {
            const gd = GAMEDATA.units[id];
            row = { name: gd ? gd.dn : `Unit ${id}`, level, count: 0, ...noLoot() };
            rows.set(key, row);
        }
        row.count++;
        addLoot(row, plunder);
        addLoot(totals, plunder);
    }

    const sorted = [...rows.values()].sort((a, b) => sumLoot(b) - sumLoot(a));
    const shown = shownResources(totals);
    const td = 'padding:1px 4px;';
    const num = td + 'text-align:right;';

    let html = `<div style="font-weight:bold;margin-bottom:6px;color:#fff;">⚔ ${t('plunderTitle')} — ${escapeHtml(city.get_Name())}</div>`;
    html += '<table style="width:100%;border-collapse:collapse;">';
    html += `<tr style="color:#999;"><th style="${td}text-align:left;">${t('plunderUnit')}</th><th style="${num}">${t('plunderLevel')}</th>`
        + `<th style="${num}">#</th>${shown.map(r => `<th style="${num}color:${r.color};">${t(r.label)}</th>`).join('')}</tr>`;
    for (const r of sorted) {
        html += `<tr><td style="${td}">${escapeHtml(r.name)}</td><td style="${num}">${r.level}</td>`
            + `<td style="${num}">${r.count}</td>${shown.map(res => `<td style="${num}">${fmt(r[res.key])}</td>`).join('')}</tr>`;
    }
    html += `<tr style="border-top:1px solid #555;font-weight:bold;"><td style="${td}" colspan="3">${t('plunderTotal')}</td>`
        + `${shown.map(r => `<td style="${num}color:${r.color};">${fmt(totals[r.key])}</td>`).join('')}</tr>`;
    html += '</table>';
    return html;
}

/** Total plunder over all defense units of a city. */
function getTotals(city, units) {
    const forgotten = !PLAYER_FACTIONS.includes(city.get_CityFaction());
    const totals = noLoot();
    for (const unit of units) {
        const plunder = getPlunder(unit.get_MdbUnitId(), unit.get_CurrentLevel(), forgotten);
        if (plunder) addLoot(totals, plunder);
    }
    return totals;
}

function fmt(n) {
    return Math.round(n).toLocaleString('de-DE');
}

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
}
