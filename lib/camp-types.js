// Shockr TA Tools - Copyright (C) 2026 Ghozt [SoO]
// SPDX-License-Identifier: GPL-3.0-or-later
// Free software under the GNU General Public License v3 or later; see LICENSE. No warranty.
/**
 * camp-types.js — Forgotten target type per source. Reports and map objects
 * number the infected camp differently, so there are two tables:
 *
 * REPORT_CAMP_TYPES — combat report header h.ad.dbn (as text):
 *   1-2 camp · 3 outpost · 4 base · 10 infected camp
 *   dbn 10 verified live 2026-12-20 (docs/probes/infected-camp-probe.js:
 *   25 infected attacks, all tp 2 / dbn "10"). Used by AttackTracker and
 *   MapLabels' own-attack labels.
 *
 * MAP_CAMP_TYPES — world object $CampType (ENPCCampType, get_CampType()):
 *   0 destroyed · 1-2 camp · 3 outpost · 4 base · 7 infected camp
 *   (7 from BaseScanner AIO: get_CampType() == 7 = "Infected Camp").
 *   Used by CampTracker, MapLabels (target on the map) and WatchList.
 *
 * Anything not listed (fortress, event) is not logged and not claimable.
 * The server accepts the same type names (TARGET_TYPES in server/attacks.py
 * and server/watchlist.py).
 */
export const REPORT_CAMP_TYPES = Object.freeze({ 1: 'camp', 2: 'camp', 3: 'outpost', 4: 'base', 10: 'infected' });

export const MAP_CAMP_TYPES = Object.freeze({ 1: 'camp', 2: 'camp', 3: 'outpost', 4: 'base', 7: 'infected' });
