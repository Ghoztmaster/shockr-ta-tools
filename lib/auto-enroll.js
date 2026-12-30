/**
 * auto-enroll.js — 5.36.0: registration in one command.
 *
 *   /st config set api.url https://packetlab.nl/shockr?code=ABC123
 *
 * The code= parameter is split off the URL: only the URL without the code is
 * stored (the code never lands in localStorage), and the code goes through the
 * same POST /api/enroll as /st register, with chat feedback instead of the popup.
 * Without a code nothing changes: the URL is stored, /st register stays manual.
 */
import { t, escapeHtml } from './i18n.js';

/**
 * Split the enrollment code off a server URL.
 * @param {*} value — the typed api.url value (a non-URL is passed through as is)
 * @returns {{url: *, code: string}} url without the code parameter; code '' when there is none
 */
export function splitEnrollCode(value) {
    if (typeof value !== 'string') return { url: value, code: '' };
    let parsed;
    try {
        parsed = new URL(value);
    } catch {
        return { url: value, code: '' };
    }
    const code = (parsed.searchParams.get('code') || '').trim();
    if (!code) return { url: value, code: '' };
    parsed.searchParams.delete('code');
    return { url: parsed.toString(), code };
}

/**
 * A server address typed in the register popup -> usable URL, or '' when it is none.
 * "packetlab.nl/shockr" gets https:// in front; a ?code= is dropped (never stored).
 * @param {string} text
 * @returns {string}
 */
export function normalizeServerUrl(text) {
    const raw = String(text || '').trim();
    if (!raw || /\s/.test(raw)) return '';
    try {
        const parsed = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`);
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
        parsed.searchParams.delete('code');
        parsed.hash = '';
        return parsed.toString();
    } catch {
        return '';
    }
}

/**
 * 5.57.0: run a registration against the server address from the popup. It is
 * stored as api.url only when the registration succeeds, so after a typing
 * error the popup asks for it again.
 * @param {object} config
 * @param {string|undefined} url — undefined: the popup did not ask, api.url is set
 * @param {() => Promise<{ok: boolean, message: string}>} action
 */
export async function withServerUrl(config, url, action) {
    if (url === undefined) return action();
    const clean = normalizeServerUrl(url);
    if (!clean) return { ok: false, message: 'registerBadUrl' };
    const before = config.get('api.url');
    config.set('api.url', clean);
    const result = await action();
    if (!result.ok) config.set('api.url', before);
    return result;
}

/**
 * The `/st config set api.url` hook: store the URL (without code), then enroll
 * when it carried a code and this player has no personal key yet.
 * @param {object} config
 * @param {object} api — ApiClient (registration, enroll)
 * @param {*} value — the typed value
 * @param {(html: string) => void} say — chat line
 * @returns {Promise<void>}
 */
export async function setApiUrl(config, api, value, say) {
    const { url, code } = splitEnrollCode(value);
    config.set('api.url', url);
    say(`[ST] api.url = ${escapeHtml(JSON.stringify(url))}`);
    if (!code) return;

    if (api.registration === 'player') {
        say(`[ST] ${escapeHtml(t('registerAutoAlready'))}`);
        return;
    }
    say(`[ST] ${escapeHtml(t('registerBusy'))}`);
    const result = await api.enroll(code);
    if (result.ok) {
        say(`[ST] ${escapeHtml(t('registerSuccessChat'))}`);
        say(`[ST] ${escapeHtml(t('registerAutoKeyHint'))}`);
    } else if (result.confirm) {
        // server 409: the player has a key from another browser; replacing it needs the popup's confirm
        say(`[ST] ${escapeHtml(t('registerAutoElsewhere'))}`);
    } else if (result.message === 'registerFailed') {
        say(`[ST] ${escapeHtml(t('registerFailed', result.vars))}`);
    } else {
        // the specific reason (invalid code, not authorized, ...) without its own ❌
        const reason = t(result.message, result.vars).replace(/^❌\s*/, '');
        say(`[ST] ${escapeHtml(t('registerFailed', { error: reason }))}`);
    }
}
