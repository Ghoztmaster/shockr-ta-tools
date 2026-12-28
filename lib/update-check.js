// Shockr TA Tools - Copyright (C) 2026 Ghozt [SoO]
// SPDX-License-Identifier: GPL-3.0-or-later
// Free software under the GNU General Public License v3 or later; see LICENSE. No warranty.
/**
 * update-check.js — tells the player about a newer script version (5.25.0, rebuilt 5.56.0).
 *
 * Tampermonkey updates the script by itself through the header's @updateURL
 * (build.js) and keeps the script id + GM storage (the config mirror) while
 * doing so. This module only TELLS the player, so nobody updates through the
 * dashboard's "Import" (new script id, GM storage gone, key gone).
 *
 * Source: GET {api.url}/api/version - public, no key needed:
 * {version, date, changelog, important}. Checked after loading and every hour.
 * Only a semver-higher server version counts:
 *   - one local chat line per version (`update.notified`; the config is shared
 *     by all worlds, so not once per world);
 *   - a dot on the toolbar's shield for as long as a newer version is known;
 *   - `important: true`: a popup with that version's changelog, once per page
 *     load ("Later" = until the next load).
 * After an update: one line "Updated to X" (`update.lastversion`), with the
 * first changelog line baked in by build.js, so it does not need the server.
 *
 * Own version: GM_info, handed to the page by lib/bootstrap.js as __stInfo.
 * The update link is always the script's own @downloadURL (build.js), never
 * anything the server sends. Any failure: one console line, nothing on screen.
 */

/* global __stInfo, __ST_DOWNLOAD_URL__, __ST_WHATS_NEW__ */

const VERSION_PATH = '/api/version';
/** Give up on a slow server: the notice is informational. */
const FETCH_TIMEOUT_MS = 8000;
export const CHECK_INTERVAL_MS = 60 * 60 * 1000;
const VERSION_RE = /^\d+(\.\d+){1,3}$/;

const KEY_NOTIFIED = 'update.notified';
const KEY_LAST = 'update.lastversion';

export const DOWNLOAD_URL = typeof __ST_DOWNLOAD_URL__ === 'string' ? __ST_DOWNLOAD_URL__ : '';
/** First changelog line of the built version, {en, de, nl}; null without a build. */
export const WHATS_NEW = typeof __ST_WHATS_NEW__ === 'object' ? __ST_WHATS_NEW__ : null;

/** The running script's version from GM_info; `fallback` when the manager gave none. */
export function ownVersion(fallback) {
    const v = typeof __stInfo === 'object' && __stInfo ? String(__stInfo.version || '').trim() : '';
    return VERSION_RE.test(v) ? v : fallback;
}

/**
 * Compare two version strings numerically, part by part ("5.26.0" > "5.9.0").
 * Missing parts count as 0 ("5.26" == "5.26.0"); non-numeric parts as 0.
 * @returns {number} negative when a < b, 0 when equal, positive when a > b
 */
export function compareVersions(a, b) {
    const pa = parse(a);
    const pb = parse(b);
    const n = Math.max(pa.length, pb.length);
    for (let i = 0; i < n; i++) {
        const d = (pa[i] || 0) - (pb[i] || 0);
        if (d !== 0) return d;
    }
    return 0;
}

function parse(v) {
    return String(v || '').trim().replace(/^v/i, '').split('.').map(p => {
        const n = parseInt(p, 10);
        return Number.isFinite(n) ? n : 0;
    });
}

/**
 * Ask the server for its version. Throws on any failure (network, HTTP error,
 * bad body, no usable version).
 * @param {string} baseUrl — api.url (trailing slash allowed)
 * @returns {Promise<{version: string, important: boolean, changes: object}>}
 *   changes = that version's changelog {en: [...], de: [...], nl: [...]}
 */
export async function fetchVersion(baseUrl, fetchFn = globalThis.fetch) {
    const base = String(baseUrl || '').trim().replace(/\/$/, '');
    if (!base) throw new Error('no server url');
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
    try {
        const resp = await fetchFn(base + VERSION_PATH, { method: 'GET', signal: ctrl.signal });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        const version = String((data && data.version) || '').trim();
        if (!VERSION_RE.test(version)) throw new Error('no version in the answer');
        const entry = Array.isArray(data.changelog) ? data.changelog.find(e => e && e.version === version) : null;
        const changes = entry && entry.changes && typeof entry.changes === 'object' ? entry.changes : {};
        return { version, important: data.important === true, changes };
    } finally {
        clearTimeout(timer);
    }
}

/** The changelog lines in `lang`, else English; always an array of strings. */
export function changesFor(changes, lang) {
    const list = [changes && changes[lang], changes && changes.en].find(l => Array.isArray(l) && l.length);
    return (list || []).filter(c => typeof c === 'string');
}

export class UpdateNotifier {
    /**
     * @param {object} opts
     * @param {import('./config.js').Config} opts.config
     * @param {string} opts.current — the running version
     * @param {() => string} opts.getUrl — server url, read on every check
     * @param {(version: string) => void} opts.onNewVersion — chat line, once per version
     * @param {(version: string|null) => void} opts.onPending — newer version known / null = up to date (dot)
     * @param {(info: {version: string, changes: object}) => void} opts.onImportant — popup, once per page load
     * @param {(version: string) => void} opts.onUpdated — first start after an update
     */
    constructor(opts) {
        this._o = opts;
        this._timer = null;
        this._popupShown = new Set();
    }

    start() {
        this._reportUpdated();
        this._timer = setInterval(() => this.check(), CHECK_INTERVAL_MS);
        return this.check();
    }

    stop() {
        clearInterval(this._timer);
        this._timer = null;
    }

    /** Never throws. */
    async check() {
        const { config, current, getUrl, fetchFn, onNewVersion, onPending, onImportant } = this._o;
        try {
            const info = await fetchVersion(getUrl(), fetchFn);
            if (compareVersions(info.version, current) <= 0) {
                onPending(null);
                return;
            }
            onPending(info.version);
            if (config.get(KEY_NOTIFIED) !== info.version) {
                config.set(KEY_NOTIFIED, info.version);
                onNewVersion(info.version);
            }
            if (info.important && !this._popupShown.has(info.version)) {
                this._popupShown.add(info.version);
                onImportant(info);
            }
        } catch (e) {
            console.log(`[ST] Update check failed: ${e && e.message ? e.message : e}`);
        }
    }

    /** One line when this version is higher than the one that ran last. */
    _reportUpdated() {
        const { config, current, onUpdated } = this._o;
        const last = config.get(KEY_LAST);
        if (last === current) return;
        config.set(KEY_LAST, current);
        // No stored version: a fresh install, or an existing one from before 5.56.0 (= updated)
        const updated = last === undefined ? !config.isNew : compareVersions(current, last) > 0;
        if (updated) onUpdated(current);
    }
}
