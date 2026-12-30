// Shockr TA Tools - Copyright (C) 2026 Ghozt [SoO]
// SPDX-License-Identifier: GPL-3.0-or-later
// Free software under the GNU General Public License v3 or later; see LICENSE. No warranty.
// Portions derived from blacha/st (Shockr Tools), Copyright (c) 2020 Blayne Chard, MIT; see NOTICE.
/**
 * scanner-util.js — extract base layout, units, and buildings from a city.
 *
 * Produces a scan payload compatible with the alliance server's ScanPayload model.
 * Depends on ClientLib patches ($OffenseUnits, $DefenseUnits) being applied.
 */
import { Base62, LayoutPacker, UnitPacker, packUnitXY } from './packer.js';
import { isWorldMapVisible } from './map-overlay.js';

/** Pause between two base scans while the world map is shown. */
export const SCAN_DELAY_FAST_MS = 100;
/**
 * Pause between two base scans in any other view. set_CurrentCityId swaps the
 * displayed base there, so a fast scan would strobe through bases; on the
 * world map it only touches the data layer and nothing flickers.
 */
export const SCAN_DELAY_SAFE_MS = 2000;

/** Pause before the next base scan, read per base (the view can change mid-scan). */
export function scanDelayMs() {
    return isWorldMapVisible() ? SCAN_DELAY_FAST_MS : SCAN_DELAY_SAFE_MS;
}

/**
 * Extract a full scan payload from a loaded city.
 * @param {object} city — a ClientLib city object (must be loaded, not ghost)
 * @returns {object|null} scan payload ready for POST, or null if extraction fails
 */
export function extractScan(city) {
    try {
        const md = ClientLib.Data.MainData.GetInstance();
        const player = md.get_Player();
        const server = md.get_Server();

        return {
            city_id: city.get_Id(),
            world_id: server.get_WorldId(),
            world_name: server.get_Name() || '',
            x: city.get_PosX(),
            y: city.get_PosY(),
            name: city.get_Name(),
            owner: city.get_OwnerName() || player.name,
            owner_id: city.get_OwnerId(),
            alliance: getAllianceName(city, md),
            alliance_id: getAllianceId(city, md),
            faction: city.get_CityFaction(),
            level_base: city.get_LvlBase(),
            level_off: city.get_LvlOffense(),
            level_def: city.get_LvlDefense(),
            tiles: getLayout(city),
            buildings: getBuildings(city),
            ...getUnits(city),
            unit_names: getUnitNames(city),
            upgrades: getUpgrades(city),
            scanned_by: player.name,
            version: city.get_Version(),
            timestamp: Date.now(),
        };
    } catch (e) {
        console.warn('[ST] extractScan failed:', e);
        return null;
    }
}

/** Get alliance name, handling own-base edge case. */
function getAllianceName(city, md) {
    if (city.get_OwnerId() === md.get_Player().id) {
        const alliance = md.get_Alliance();
        return alliance ? alliance.get_Name() : '';
    }
    return city.get_OwnerAllianceName() || '';
}

/** Get alliance ID, handling own-base edge case. */
function getAllianceId(city, md) {
    if (city.get_OwnerId() === md.get_Player().id) {
        const alliance = md.get_Alliance();
        return alliance ? alliance.get_Id() : 0;
    }
    return city.get_OwnerAllianceId() || 0;
}

/** Pack city layout (9×16 resource grid) into base62. */
function getLayout(city) {
    const rows = [];
    for (let y = 0; y < 16; y++) {
        const row = [];
        for (let x = 0; x < 9; x++) {
            row.push(city.GetResourceType(x, y));
        }
        rows.push(LayoutPacker.pack(row));
    }
    return Base62.pack(rows);
}

/** Pack buildings into base62. */
function getBuildings(city) {
    try {
        const buildings = city.get_Buildings();
        if (!buildings || !buildings.d) return '';
        const packed = Object.values(buildings.d).map(unit => packUnit(unit));
        return Base62.pack(packed);
    } catch {
        return '';
    }
}

/** Pack offense and defense units into base62 strings. */
function getUnits(city) {
    try {
        const units = city.get_CityUnitsData();
        if (!units) return { defense_units: '', offense_units: '' };

        const defUnits = units.$DefenseUnits;
        const offUnits = units.$OffenseUnits;
        const faction = city.get_CityFaction();

        const def = defUnits && defUnits.d
            ? Base62.pack(Object.values(defUnits.d).map(u => packUnit(u)))
            : '';

        // Forgotten/NPC bases have no offense
        const off = (faction === 1 || faction === 2) && offUnits && offUnits.d
            ? Base62.pack(Object.values(offUnits.d).map(u => packUnit(u)))
            : '';

        return { defense_units: def, offense_units: off };
    } catch {
        return { defense_units: '', offense_units: '' };
    }
}

/** Pack a single unit: xy + mdb id + level. */
function packUnit(unit) {
    const xy = packUnitXY(unit.get_CoordX(), unit.get_CoordY());
    return UnitPacker.pack({
        xy,
        id: unit.get_MdbUnitId(),
        level: unit.get_CurrentLevel(),
    });
}

/**
 * Map of mdb unit id -> { name, displayName } for every defense/offense unit
 * in the city, so the website can show "Mammoth Lv24" instead of "ID 192 Lv24".
 * Kept out of the packed unit strings (fixed 24-bit format, shared with old
 * clients). Best effort: a unit whose name can't be read is simply left out
 * and the website falls back to its ID.
 */
function getUnitNames(city) {
    const names = {};
    try {
        const units = city.get_CityUnitsData();
        if (!units) return names;
        for (const list of [units.$DefenseUnits, units.$OffenseUnits]) {
            if (!list || !list.d) continue;
            for (const u of Object.values(list.d)) {
                try {
                    const id = u.get_MdbUnitId();
                    if (names[id]) continue;
                    const entry = readUnitName(u, id);
                    if (entry) names[id] = entry;
                } catch { /* skip this unit */ }
            }
        }
    } catch { /* no names — website shows IDs */ }
    return names;
}

/** Read { name: info.n, displayName: info.dn } via the first source that has them. */
function readUnitName(unit, id) {
    const sources = [
        () => unit.get_UnitGameData_Obj(),
        () => GAMEDATA.units[id],
        () => ClientLib.Res.ResMain.GetInstance().GetUnit_Obj(id),
    ];
    for (const src of sources) {
        let info = null;
        try { info = src(); } catch { continue; }
        if (!info) continue;
        const name = typeof info.n === 'string' ? info.n.slice(0, 60) : '';
        const displayName = typeof info.dn === 'string' ? info.dn.slice(0, 60) : '';
        if (name || displayName) return { name, displayName };
    }
    return null;
}

/** Get research/upgrade data from a city. */
function getUpgrades(city) {
    try {
        if (city.IsOwnBase()) {
            return getPlayerResearch();
        }
        const modules = city.get_ActiveModules();
        if (!modules) return {};

        const upgrades = {};
        for (const mod of modules) {
            const unitMod = getUnitModule(mod);
            if (!unitMod) continue;
            const { id, level } = unitMod;
            if (!upgrades[id] || upgrades[id] < level) {
                upgrades[id] = level;
            }
        }
        return upgrades;
    } catch {
        return {};
    }
}

/** Get player's own research levels. */
function getPlayerResearch() {
    try {
        const research = ClientLib.Data.MainData.GetInstance().get_Player().get_PlayerResearch();
        const output = {};
        for (const type of [1, 2]) { // TechOffense, TechDefense
            for (const re of research.GetResearchItemListByType(type).l) {
                if (re.get_CurrentLevel() === 0) continue;
                output[re.get_GameDataUnit_Obj().i] = re.get_CurrentLevel();
            }
        }
        return output;
    } catch {
        return {};
    }
}

/** Map a module ID to a unit ID + level. Cached. */
const _unitModuleCache = new Map();
function getUnitModule(moduleId) {
    if (_unitModuleCache.size === 0) {
        // Build cache from GAMEDATA
        try {
            for (const unit of Object.values(GAMEDATA.units)) {
                for (const mod of unit.m) {
                    _unitModuleCache.set(mod.i, {
                        id: unit.i,
                        level: mod.r.length === 0 ? 1 : 2,
                    });
                }
            }
        } catch { /* ignore */ }
    }
    return _unitModuleCache.get(moduleId) || null;
}

/**
 * Shared scan lock — scanners switch the current city view, so only one
 * may run at a time.
 *
 * 5.56.1: the lock is also kept on the page (a string naming the holder, or
 * null), so other scripts that switch the city can read and set it. Without
 * such a script nothing changes.
 */
const PAGE_LOCK_KEY = '__taCityLock';
let scanLockOwner = null;

/** @returns {boolean} true if the lock was acquired */
export function acquireScanLock(owner) {
    const blocker = scanBlocker();
    if (blocker && blocker !== owner) return false;
    scanLockOwner = owner;
    globalThis[PAGE_LOCK_KEY] = owner;
    return true;
}

export function releaseScanLock(owner) {
    if (scanLockOwner === owner) scanLockOwner = null;
    if (globalThis[PAGE_LOCK_KEY] === owner) globalThis[PAGE_LOCK_KEY] = null;
}

/** Name of the scanner currently holding the lock (ours or another script's), or null. */
export function scanLockHolder() {
    return scanLockOwner || globalThis[PAGE_LOCK_KEY] || null;
}

/**
 * Why no scan may start now: the lock holder, or 'External optimizer' while an external
 * optimizer reports a busy run through window.__taRunActive() (that depends on
 * the current city but holds no lock).
 */
export function scanBlocker() {
    const holder = scanLockHolder();
    if (holder) return holder;
    try {
        return typeof globalThis.__taRunActive === 'function' && globalThis.__taRunActive() ? 'External optimizer' : null;
    } catch {
        return null;
    }
}

const LOCK_WAIT_MS = 5000;        // idle scan: re-check a blocked scan every 5s
const LOCK_WAIT_MAX = 120;        // ... for at most 10 minutes

/**
 * Wait until a scan may start.
 * @param {() => boolean} allowed re-checked after every wait; false = give up
 * @returns {Promise<boolean>}
 */
export async function waitForScanLock(allowed) {
    for (let i = 0; i < LOCK_WAIT_MAX && scanBlocker(); i++) {
        await new Promise(r => setTimeout(r, LOCK_WAIT_MS));
        if (!allowed()) return false;
    }
    return !scanBlocker();
}

/** Put the city from before the scan back, unless the player (or the game) picked another one meanwhile. */
export function restoreCity(originalCityId, lastLoadedId) {
    if (!originalCityId || lastLoadedId === null) return;
    try {
        const cities = ClientLib.Data.MainData.GetInstance().get_Cities();
        if (cities.get_CurrentCityId() === lastLoadedId) cities.set_CurrentCityId(originalCityId);
    } catch { /* ignore */ }
}
