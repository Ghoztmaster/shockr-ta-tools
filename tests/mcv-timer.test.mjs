// McvTimer (plugins/mcv-timer.js): progress to the next MCV.
// Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const esbuild = require('esbuild');
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

async function load() {
    const out = await esbuild.build({
        stdin: { contents: `export * from './plugins/mcv-timer.js'; export { initI18n } from './lib/i18n.js';`, resolveDir: root },
        bundle: true, format: 'esm', write: false,
    });
    return import('data:text/javascript,' + encodeURIComponent(out.outputFiles[0].text));
}

const GOLD = 3;
const RP = 6;

function setup({ next = { rr: [{ t: GOLD, c: 1000000 }, { t: RP, c: 400000 }, { t: 0, c: 5 }] }, item = true,
    credits = 250000, rp = 500000, delta = 10, bonus = 5, stepsPerHour = 1200 } = {}) {
    globalThis.ClientLib = {
        Base: {
            EResourceType: { Gold: GOLD, ResearchPoints: RP },
            ETechName: { Research_BaseFound: 'BF' },
            Tech: { GetTechIdFromTechNameAndFaction: (name, faction) => { assert.equal(name, 'BF'); assert.equal(faction, 1); return 42; } },
        },
        Data: { MainData: { GetInstance: () => ({
            get_Player: () => ({
                get_Faction: () => 1,
                get_PlayerResearch: () => ({
                    GetResearchItemFomMdbId: (id) => { assert.equal(id, 42); return item ? { get_NextLevelInfo_Obj: () => next } : null; },
                }),
                GetCreditsCount: () => credits,
                get_ResearchPoints: () => rp,
                get_Credits: () => ({ Delta: delta, ExtraBonusDelta: bonus }),
            }),
            get_Time: () => ({ get_StepsPerHour: () => stepsPerHour }),
        }) } },
    };
}

function fakeConfig(data = {}) {
    return { get(k, d) { const v = data[k.toLowerCase()]; return v !== undefined ? v : d; }, set(k, v) { data[k.toLowerCase()] = v; } };
}

const mod = await load();
mod.initI18n(fakeConfig({ language: 'en' }));

test('readMcv: needed credits / RP from rr, credits per hour = (Delta + Bonus) x steps per hour', () => {
    setup();
    assert.deepEqual(mod.readMcv(), { credits: 250000, creditsNeeded: 1000000, rp: 500000, rpNeeded: 400000, creditsPerHour: 18000 });
});

test('readMcv: no next level -> null, no research item -> undefined', () => {
    setup({ next: null });
    assert.equal(mod.readMcv(), null);
    setup({ item: false });
    assert.equal(mod.readMcv(), undefined);
});

test('progress: %, ok flags and hours left; no growth -> null', () => {
    const p = mod.progress({ credits: 250000, creditsNeeded: 1000000, rp: 500000, rpNeeded: 400000, creditsPerHour: 18000 });
    assert.equal(p.credits.pct, 25);
    assert.equal(p.credits.ok, false);
    assert.ok(Math.abs(p.credits.hoursLeft - 750000 / 18000) < 1e-9);
    assert.equal(p.rp.pct, 125);
    assert.equal(p.rp.ok, true);
    assert.equal(mod.progress({ credits: 1, creditsNeeded: 10, rp: 0, rpNeeded: 1, creditsPerHour: 0 }).credits.hoursLeft, null);
});

test('daysFromHours: MaelstromTools format d.hh:mm', () => {
    assert.equal(mod.daysFromHours(41.6667), '1d.17:40');
    assert.equal(mod.daysFromHours(0.5), '0d.00:30');
});

test('render: extended shows both lines with colours; compact shows T$ / RP (+...)', () => {
    const p = mod.progress({ credits: 250000, creditsNeeded: 1000000, rp: 500000, rpNeeded: 400000, creditsPerHour: 18000 });
    const ext = mod.renderExtended(p);
    assert.match(ext, /ff8a7f;">Credits</);       // red: not enough
    assert.match(ext, /92ff7f;">RP</);            // green: enough
    assert.match(ext, /25%/);
    assert.match(ext, /1d\.17:39/);           // 41.666... h, minutes floored as MaelstromTools
    const cmp = mod.renderCompact(p);
    assert.match(cmp, /T\$ 1d\.17:39/);
    assert.match(cmp, /RP \(\+100\.0k\)/);
});

test('plugin metadata: off by default', () => {
    const p = new mod.McvTimer(fakeConfig(), { register() {}, unregister() {} });
    assert.equal(p.name, 'McvTimer');
    assert.equal(p.defaultEnabled, false);
});

// ─── Expected dates (5.58.0) ────────────────────────────────────────

const HOUR = 3600 * 1000;
const DAY = 24 * HOUR;
const NOW = Date.UTC(2026, 11, 31, 12);
const mcv = (over) => ({ credits: 100000, creditsNeeded: 1000000, rp: 100000, rpNeeded: 400000, creditsPerHour: 1000, ...over });

test('estimate: the slowest of credits and RP decides; no growth -> null; enough counts as 0', () => {
    assert.deepEqual(mod.estimate(mcv(), 90000, 10000), { days: 30, slowest: 'rp', creditsPerDay: 90000, rpPerDay: 10000 });
    assert.equal(mod.estimate(mcv(), 30000, 100000).slowest, 'credits');
    assert.equal(mod.estimate(mcv(), 90000, 0).days, null);
    assert.equal(mod.estimate(mcv(), -5, 10000).days, null);
    assert.equal(mod.estimate(mcv({ rp: 500000 }), 90000, 0).days, 10);
});

test('addSample: one per hour, window plus one older reading, nothing while the client is empty', () => {
    let h = { need: null, s: [] };
    assert.equal(mod.addSample(h, mcv({ credits: 0, rp: 0 }), NOW), h);
    for (let i = 0; i <= 24 * 5 * 6; i++) h = mod.addSample(h, mcv({ credits: 1 + i }), NOW + i * HOUR / 6);
    const end = NOW + 5 * DAY;
    assert.equal(h.s.length, 73);
    assert.equal(h.s[0][0], end - 3 * DAY);
    assert.equal(mod.addSample(h, mcv(), end + HOUR / 2), h);
});

test('measure: needs a day of readings, spending counts, start of the window interpolated', () => {
    const h = { need: [1000000, 400000], s: [[NOW - 20 * HOUR, 50000, 0]] };
    assert.deepEqual(mod.measure(h, mcv(), NOW), { waitMs: 4 * HOUR });
    assert.deepEqual(mod.measure({ need: null, s: [] }, mcv(), NOW), { waitMs: DAY });
    // +60k, -20k transport, now 100k: (100k - 40k) / 2 days
    const spent = { need: h.need, s: [[NOW - 2 * DAY, 40000, 80000], [NOW - DAY, 100000, 90000], [NOW - HOUR, 80000, 95000]] };
    assert.deepEqual(mod.measure(spent, mcv(), NOW), { creditsPerDay: 30000, rpPerDay: 10000, spanDays: 2 });
    // game closed from 5 to 1 days ago, +40k in between: 60k at the start of the window
    const gap = { need: h.need, s: [[NOW - 5 * DAY, 40000, 40000], [NOW - DAY, 80000, 80000]] };
    const m = mod.measure(gap, mcv({ credits: 120000, rp: 120000 }), NOW);
    assert.ok(Math.abs(m.creditsPerDay - 20000) < 1e-6);
    assert.equal(m.spanDays, 3);
});

test('buying an MCV is not counted as spending', () => {
    let h = { need: [1000000, 400000], s: [[NOW - 2 * DAY, 900000, 380000]] };
    const after = mcv({ credits: 100000, creditsNeeded: 2000000, rp: 40000, rpNeeded: 800000 });
    h = mod.addSample(h, after, NOW);
    assert.deepEqual(h.need, [2000000, 800000]);
    const m = mod.measure(h, after, NOW);
    assert.equal(m.creditsPerDay, 100000);
    assert.equal(m.rpPerDay, 30000);
});

test('expected: line, dates and tooltip with the averages used', () => {
    const m = mcv({ creditsPerHour: 900000 / 24 / 85.5 });
    const loot = { days: 3, attacks: 12, credits: 90000, rp: 36000 };
    const x = mod.expected(m, loot, { creditsPerDay: 37500, rpPerDay: 20000, spanDays: 3 }, NOW);
    assert.equal(x.line, '85d production · ~25d with loot · ~24d measured');   // 300k RP at 12k/day; 900k credits at 37.5k/day
    assert.equal(x.dates, 'Jan 25 with loot · Jan 24 measured');
    assert.match(x.tip, /your 12 won attacks of the last 3 days gave 30\.0k credits and 12\.0k RP per day/);
    assert.match(x.tip, /Slowest: RP[\s\S]*Slowest: Credits/);
    assert.match(mod.renderExpected(x, false), /Expected: Jan 25/);
    assert.doesNotMatch(mod.renderExpected(x, true), /production/);
});

test('expected: missing data gives a dash and the reason; nothing once the MCV is affordable', () => {
    const x = mod.expected(mcv(), null, { waitMs: 13.5 * HOUR }, NOW);
    assert.match(x.line, /– with loot · – measured$/);
    assert.equal(x.dates, '');
    assert.match(x.tip, /\/st register/);
    assert.match(x.tip, /about 14 more hours/);
    const none = mod.expected(mcv(), { days: 3, attacks: 0, credits: 0, rp: 0 }, null, NOW);
    assert.match(none.tip, /no won attacks logged/);
    assert.equal(mod.expected(mcv({ credits: 1000000, rp: 400000 }), null, null, NOW), null);
    assert.equal(mod.renderExpected(null, false), '');
});

test('refresh: asks the server for the own loot once, stores a reading per world and player, sets the tooltip', async () => {
    setup({ rp: 100000 });
    const md = ClientLib.Data.MainData.GetInstance();
    const player = { ...md.get_Player(), get_Id: () => 7 };
    ClientLib.Data.MainData.GetInstance = () => ({ ...md, get_Player: () => player, get_Server: () => ({ get_WorldId: () => 455 }) });
    const store = {};
    globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } };
    const calls = [];
    const api = { isConfigured: true, registration: 'player', request: async (method, p) => { calls.push(`${method} ${p}`); return { own: { days: 3, attacks: 2, credits: 3000000, rp: 300000 } }; } };
    const p = new mod.McvTimer(fakeConfig(), { register() {}, unregister() {} }, api);
    p.running = true;
    p._panel = {}; p._title = {}; p._toggle = {}; p._body = { title: '', innerHTML: '' };
    p.refresh();
    await new Promise(r => setTimeout(r, 0));
    p.refresh();
    assert.deepEqual(calls, ['GET /api/attacks/alliance?worldId=455&own=3']);
    assert.deepEqual(Object.keys(store), ['st-mcv-history-455-7']);
    assert.equal(JSON.parse(store['st-mcv-history-455-7']).s.length, 1);
    assert.match(p._body.innerHTML, /~3d with loot/);
    assert.match(p._body.title, /your 2 won attacks/);

    api.registration = 'shared';      // the shared key does not say who asks
    p._loot = null;
    p.refresh();
    assert.equal(calls.length, 1);
    delete globalThis.localStorage;
});
