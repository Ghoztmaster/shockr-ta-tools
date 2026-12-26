/**
 * camp-type-probe.js — which map type does an Infected Camp have? Read-only.
 *
 * Background: reports number an infected camp dbn 10 (infected-camp-probe.js,
 * 2026-12-20). For the map, lib/camp-types.js MAP_CAMP_TYPES assumes world
 * object $CampType 7 (from BaseScanner AIO "get_CampType() == 7"). A check on
 * 195:307, where CampTracker had announced an "L48 Infected Camp", gave
 * $CampType 0 and level 46.69. BaseScanner's get_CampType() is most likely
 * the Vis region object's getter, not our $CampType patch (world object,
 * `e>>22 & mask`), so both are read here side by side.
 *
 * Paste into the F12 console of the game tab (world map open; Shockr may stay
 * on). Walks every world cell within attack range of each own base (the area
 * CampTracker looks at) plus the area around the current view, and for every
 * Type 3 object (NPC camp) logs:
 *   - x:y, world $CampType, $Level, $Id
 *   - the region object (what the map draws): class, get_CampType(),
 *     get_BaseLevel(), get_BaseLevelFloat(), get_Name() - whichever exist
 *   - every other 0-argument get_* on the region object with a primitive value
 * Then groups per world $CampType and per region get_CampType(). Nothing is
 * changed, selected or sent. Copy the whole console output back.
 *
 * Result 2026-12-20 (world 477, 85 camps in view): world $CampType ==
 * region get_CampType() for every object. 7 = "Infected" (34), 2 = "Camp" (29),
 * 0 = get_IsDestroyed() true, conditions 0, named "Camp" (22). 195:307 was a
 * destroyed camp (id 1439723, level 46.69 -> $Level 47). MAP_CAMP_TYPES is right.
 * Region objects only exist for cells in view: elsewhere regionCampType is undefined.
 *
 * Compare the rows with what the map shows (hover / click a camp: "Infected
 * Camp" vs "Camp" / "Outpost") and note a couple of coordinates of each.
 */
(() => {
    const md = ClientLib.Data.MainData.GetInstance();
    const world = md.get_World();
    const vis = ClientLib.Vis.VisMain.GetInstance();
    const region = vis.get_Region();
    const gw = region.get_GridWidth();
    const gh = region.get_GridHeight();
    const maxDist = md.get_Server().get_MaxAttackDistance();

    // Cells: attack range of each own base + the current view
    const cells = new Map();
    const addCircle = (cx, cy, r) => {
        for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
            if (dx * dx + dy * dy <= r * r) cells.set((cx + dx) + ':' + (cy + dy), [cx + dx, cy + dy]);
        }
    };
    for (const city of Object.values(md.get_Cities().get_AllCities().d)) addCircle(city.get_PosX(), city.get_PosY(), Math.ceil(maxDist));
    try {
        const vx = Math.round(region.get_PosX() / gw + region.get_ViewWidth() / gw / 2);
        const vy = Math.round(region.get_PosY() / gh + region.get_ViewHeight() / gh / 2);
        if (Number.isFinite(vx) && Number.isFinite(vy)) addCircle(vx, vy, 15);
    } catch { /* view centre not readable: own bases only */ }

    const call = (o, name) => {
        try { return typeof o[name] === 'function' ? o[name]() : undefined; } catch (e) { return 'ERR ' + (e && e.message); }
    };
    const getters = (o) => {
        const out = {};
        if (!o) return out;
        const names = new Set();
        for (let p = o; p && p !== Object.prototype; p = Object.getPrototypeOf(p)) {
            for (const n of Object.getOwnPropertyNames(p)) if (/^get_/.test(n)) names.add(n);
        }
        for (const n of [...names].sort()) {
            let fn;
            try { fn = o[n]; } catch { continue; }
            if (typeof fn !== 'function' || fn.length !== 0) continue;
            const v = call(o, n);
            if (v === null || ['number', 'string', 'boolean'].includes(typeof v)) out[n] = v;
        }
        return out;
    };

    const rows = [];
    for (const [x, y] of cells.values()) {
        const obj = world.GetObjectFromPosition(x, y);
        if (!obj || obj.Type !== 3) continue;
        let reg = null;
        try { reg = region.GetObjectFromPosition(x * gw, y * gh); } catch { /* none */ }
        const g = getters(reg);
        rows.push({
            xy: x + ':' + y,
            worldCampType: obj.$CampType,
            worldLevel: obj.$Level,
            id: obj.$Id,
            regionClass: reg ? (reg.basename || (reg.constructor && reg.constructor.name) || '?') : null,
            regionCampType: call(reg || {}, 'get_CampType'),
            regionLevel: call(reg || {}, 'get_BaseLevel'),
            regionLevelFloat: call(reg || {}, 'get_BaseLevelFloat'),
            regionName: call(reg || {}, 'get_Name'),
            otherGetters: JSON.stringify(g),
        });
    }
    rows.sort((a, b) => String(a.worldCampType).localeCompare(String(b.worldCampType)) || a.xy.localeCompare(b.xy));

    console.log(`=== ${rows.length} Type 3 objects (${cells.size} cells) ===`);
    console.table(rows.map(({ otherGetters, ...r }) => r));
    const group = (key) => {
        const g = {};
        for (const r of rows) {
            const k = String(r[key]);
            (g[k] ||= { count: 0, examples: [] }).count++;
            if (g[k].examples.length < 5) g[k].examples.push(`${r.xy} L${r.regionLevelFloat ?? r.worldLevel}`);
        }
        return g;
    };
    console.log('=== per world $CampType ===\n' + JSON.stringify(group('worldCampType'), null, 1));
    console.log('=== per region get_CampType() ===\n' + JSON.stringify(group('regionCampType'), null, 1));
    console.log('=== all region getters per object ===');
    for (const r of rows) console.log(r.xy, 'world', r.worldCampType, '|', r.otherGetters);
    const at = rows.find(r => r.xy === '195:307');
    console.log('=== 195:307 ===', at || 'no Type 3 object there now');
})();
