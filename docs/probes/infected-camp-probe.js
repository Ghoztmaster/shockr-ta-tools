/**
 * infected-camp-probe.js — why are attacks on Infected Camps (18 Dec 2026)
 * not logged by plugins/attack-tracker.js? Read-only.
 *
 * Paste into the F12 console of the game tab (Shockr may stay on). Fetches
 * report headers with GetReportHeaderAll, the same route as AttackTracker,
 * 50 per page, for report categories 0-5, until it is past 17 Dec. Nothing
 * is marked read or deleted. Copy the whole console output back.
 *
 * Answers:
 *   1. the 18 Dec headers in category 1 (own attacks): tp, ad.dbn, ad.dbl,
 *      ad.dbx/dby and the full ad - which isLoggable() condition fails
 *      (tp !== 2, dbn not in CAMP_TYPES, coords, t)
 *   2. per category: how many headers on 18 Dec, which tp/dbn values -
 *      are event reports in another category than 1?
 *   3. the position of the 18 Dec reports in the list (> 50 = past HEADER_TAKE)
 *   4. AttackTracker's done state (cutoff past 18 Dec = skipped)
 */
(async () => {
    const net = ClientLib.Net.CommunicationManager.GetInstance();
    const U = phe.cnc.Util;
    const ask = (type, skip, take) => new Promise(res => {
        const to = setTimeout(() => res(null), 15000);
        net.SendSimpleCommand('GetReportHeaderAll', { type, skip, take, sort: 1, ascending: false },
            U.createEventDelegate(ClientLib.Net.CommandResult, window, (_c, d) => {
                clearTimeout(to);
                res(Array.isArray(d) ? d : []);
            }), null);
    });
    const DAY = new Date(2026, 11, 18).toDateString();
    const BEFORE = new Date(2026, 11, 17).getTime();
    const isDay = h => new Date(h.t).toDateString() === DAY;
    const loggable = h => {
        const ad = h.ad || {};
        if (h.tp !== 2) return 'tp ' + h.tp + ' (not 2 = NPCRaid)';
        if (![1, 2, 3, 4, 7].includes(parseInt(ad.dbn, 10))) return 'dbn ' + JSON.stringify(ad.dbn) + ' not in CAMP_TYPES';
        if (!Number.isFinite(Number(ad.dbx)) || !Number.isFinite(Number(ad.dby))) return 'no coords';
        if (typeof h.t !== 'number') return 't not a number';
        return 'ok';
    };
    const summary = {};
    for (const type of [0, 1, 2, 3, 4, 5]) {
        let all = [];
        for (let skip = 0; skip < 500; skip += 50) {
            const page = await ask(type, skip, 50);
            if (!page || !page.length) break;
            all = all.concat(page);
            if (all.some(h => h.t < BEFORE)) break;
        }
        const day = all.filter(isDay);
        summary[type] = {
            headers: all.length,
            on18Dec: day.length,
            tp: [...new Set(day.map(h => h.tp))],
            dbn: [...new Set(day.map(h => h.ad && h.ad.dbn))],
            firstPosition: day.length ? all.indexOf(day[0]) : null,
            lastPosition: day.length ? all.indexOf(day[day.length - 1]) : null,
        };
        if (type === 1) {
            console.log('=== category 1, 18 Dec ===');
            console.table(day.map(h => ({
                pos: all.indexOf(h), id: h.i, time: new Date(h.t).toLocaleTimeString(), tp: h.tp,
                dbn: h.ad && h.ad.dbn, dbl: h.ad && h.ad.dbl, xy: h.ad && (h.ad.dbx + ':' + h.ad.dby),
                isLoggable: loggable(h), ad: JSON.stringify(h.ad),
            })));
        }
    }
    console.log('=== per category ===\n' + JSON.stringify(summary, null, 1));
    const w = ClientLib.Data.MainData.GetInstance().get_Server().get_WorldId();
    const s = JSON.parse(localStorage.getItem('st-attacks-done-' + w) || 'null');
    console.log('=== AttackTracker done state ===',
        s ? { cutoff: new Date(s.cutoff).toLocaleString(), ids: s.done.length } : 'none');
})();
