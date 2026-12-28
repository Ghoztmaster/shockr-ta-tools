// Shockr TA Tools - Copyright (C) 2026 Ghozt [SoO]
// SPDX-License-Identifier: GPL-3.0-or-later
// Free software under the GNU General Public License v3 or later; see LICENSE. No warranty.
/**
 * st-command.js — what counts as a /st command line (chat CLI, ChatHelper, import panel).
 */

/** A chat line is a command only when it starts with /st as a word (leading spaces allowed). */
export function isStCommand(text) {
    return /^\s*\/st(?=\s|$)/.test(String(text || ''));
}

/**
 * "st config ..." without the slash: the command name after "st" when it is one
 * of `names`, else null. The name must be known, so ordinary chat gives no hint.
 */
export function missingSlashCommand(text, names) {
    const m = String(text || '').match(/^\s*st\s+(\S+)/i);
    const cmd = m && m[1].toLowerCase();
    return cmd && names.includes(cmd) ? cmd : null;
}

/** Pasted text that is a command, not an export: also quoted, or without the slash. */
export function looksLikeStCommand(text) {
    return /^[\s"'`„“”‚‘’«»]*\/?st\s+[a-z]/i.test(String(text || ''));
}
