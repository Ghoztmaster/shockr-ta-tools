// Shockr TA Tools - Copyright (C) 2026 Ghozt [SoO]
// SPDX-License-Identifier: GPL-3.0-or-later
// Free software under the GNU General Public License v3 or later; see LICENSE. No warranty.
/**
 * guide-link.js — link to the "connect to the server" steps of the install
 * guide, in the player's language (5.57.0).
 *
 * The visible text is the address itself, so it can also be typed over. The
 * address is fixed: never taken from the config or the server.
 */
import { t, escapeHtml, getLanguage } from './i18n.js';

const GUIDE = 'https://packetlab.nl/shockr/install';

export function guideUrl() {
    return `${GUIDE}?lang=${encodeURIComponent(getLanguage())}#server`;
}

/** A translated text as chat HTML, with `{guide}` replaced by the link. */
export function textWithGuide(key, vars) {
    const link = `<a href="${escapeHtml(guideUrl())}" target="_blank" rel="noopener" style="color:#ffb74d;text-decoration:underline;cursor:pointer;">${GUIDE.replace('https://', '')}</a>`;
    return escapeHtml(t(key, vars)).replace('{guide}', () => link);
}
