// Shockr TA Tools - Copyright (C) 2026 Ghozt [SoO]
// SPDX-License-Identifier: GPL-3.0-or-later
// Free software under the GNU General Public License v3 or later; see LICENSE. No warranty.
/**
 * camp-types.js — ENPCCampType → target type, shared by AttackTracker,
 * MapLabels and WatchList (report header h.ad.dbn as text, world object $CampType).
 *
 *   0 destroyed · 1-2 camp · 3 outpost · 4 base · 7 infected camp
 *   (5/6 fortress/event are not mapped: not logged, not claimable)
 *
 * The server accepts the same values (TARGET_TYPES in server/attacks.py
 * and server/watchlist.py).
 */
export const CAMP_TYPES = Object.freeze({ 1: 'camp', 2: 'camp', 3: 'outpost', 4: 'base', 7: 'infected' });
