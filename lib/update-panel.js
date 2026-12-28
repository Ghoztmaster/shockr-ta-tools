// Shockr TA Tools - Copyright (C) 2026 Ghozt [SoO]
// SPDX-License-Identifier: GPL-3.0-or-later
// Free software under the GNU General Public License v3 or later; see LICENSE. No warranty.
/**
 * update-panel.js — popup for an important update (5.56.0): what is new, "Update now", "Later".
 *
 * "Update now" is a plain link to the script's @downloadURL (a link, so no popup
 * blocker); the panel stays open with the reload hint. "Later", ✕ and Escape
 * close it; lib/update-check.js shows it again on the next page load.
 */
import { t } from './i18n.js';

const PANEL_ID = 'st-update-panel';
const BTN = 'padding:5px 12px;color:#fff;border-radius:3px;cursor:pointer;font-size:12px;text-decoration:none;';

export class UpdatePanel {
    constructor() {
        this._panel = null;
        this._onKeyDown = (e) => { if (e.key === 'Escape') this.hide(); };
    }

    hide() {
        document.removeEventListener('keydown', this._onKeyDown);
        if (this._panel) this._panel.remove();
        this._panel = null;
    }

    /** @param {{version: string, changes: string[], url: string}} info — changes in the player's language */
    show({ version, changes, url }) {
        this.hide();
        const panel = document.createElement('div');
        panel.id = PANEL_ID;
        panel.style.cssText = `
            position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%);
            z-index: 10002; width: 440px; max-width: calc(100vw - 16px); max-height: calc(100vh - 32px);
            overflow-y: auto; box-sizing: border-box;
            background: rgba(20, 20, 20, 0.95); color: #ddd; border: 1px solid #ff9800; border-radius: 4px;
            padding: 10px 14px 14px; font-family: 'Segoe UI', Tahoma, sans-serif; font-size: 12px;
            pointer-events: auto;`;

        const close = el('div', '✕', 'float:right;cursor:pointer;color:#999;font-size:14px;line-height:1;padding:2px 0 4px 8px;');
        close.title = t('close');
        close.addEventListener('click', () => this.hide());
        const title = el('div', t('updatePanelTitle', { version }), 'color:#ffb74d;font-size:13px;font-weight:bold;margin-bottom:8px;');
        panel.append(close, title);

        // textContent only: the lines come from the server
        if (changes.length) {
            const list = el('ul', '', 'margin:0 0 10px;padding-left:18px;line-height:1.5;');
            for (const c of changes) list.append(el('li', c, ''));
            panel.append(list);
        }
        panel.append(el('div', t('updatePanelReload'), 'color:#aaa;line-height:1.4;'));

        const now = el('a', t('updatePanelNow'), `${BTN}background:#2a5a8a;border:1px solid #3a7ab8;`);
        now.href = url;
        now.target = '_blank';
        now.rel = 'noopener';
        const later = el('button', t('updatePanelLater'), `${BTN}background:#444;border:1px solid #666;`);
        later.type = 'button';
        later.addEventListener('click', () => this.hide());
        const row = el('div', '', 'display:flex;gap:6px;margin-top:10px;');
        row.append(now, later);
        panel.append(row);

        document.body.appendChild(panel);
        document.addEventListener('keydown', this._onKeyDown);
        this._panel = panel;
    }
}

function el(tag, text, css) {
    const node = document.createElement(tag);
    node.textContent = text;
    node.style.cssText = css;
    return node;
}
