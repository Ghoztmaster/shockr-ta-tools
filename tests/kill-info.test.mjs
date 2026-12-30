// KillInfo: /st plunder names every resource correctly (plugins/kill-info.js, 5.56.2). Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const esbuild = require('esbuild');
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const chat = globalThis.__killInfoChat = [];

const out = await esbuild.build({
    stdin: { contents: `export * from './plugins/kill-info.js';`, resolveDir: root },
    bundle: true, format: 'esm', write: false,
    plugins: [{
        name: 'stub-main',
        setup(b) {
            b.onResolve({ filter: /lib\/main\.js$/ }, () => ({ path: 'main', namespace: 'stub' }));
            b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({ contents: 'export function chatMessage(m) { globalThis.__killInfoChat.push(m); }' }));
        },
    }],
});
const mod = await import('data:text/javascript,' + encodeURIComponent(out.outputFiles[0].text));

const cost = (t, c) => ({ t, c });
globalThis.GAMEDATA = { units: {
    200: { dn: 'Bunker', r: { 1: { rer: [cost(1, 10), cost(2, 20), cost(3, 30), cost(6, 60), cost(7, 999)], rr: [cost(2, 5)] } } },
    201: { dn: 'Wall', r: { 1: { rer: [cost(2, 7)] } } },
} };

/** Opens the panel for a Forgotten base with these units; returns { html, chat }. */
function plunder(ids) {
    const el = () => ({ style: {}, addEventListener() {}, appendChild() {}, remove() {}, innerHTML: '' });
    const made = [];
    globalThis.document = { createElement: () => { const e = el(); made.push(e); return e; }, body: { appendChild() {}, contains: () => true } };
    const units = ids.map(id => ({ get_MdbUnitId: () => id, get_CurrentLevel: () => 1 }));
    const city = { get_IsGhostMode: () => false, get_CityFaction: () => 5, get_Name: () => 'Base', get_LvlBase: () => 24.6,
        get_CityUnitsData: () => ({ $DefenseUnits: { d: units } }) };
    globalThis.ClientLib = {
        Data: { MainData: { GetInstance: () => ({ get_Cities: () => ({ GetCity: () => city, get_CurrentCity: () => city }) }) } },
        Vis: { VisMain: { GetInstance: () => ({ get_SelectedObject: () => ({ get_Id: () => 1 }) }) } },
    };
    chat.length = 0;
    new mod.KillInfo({}, {}).toggle();
    return { html: made.map(e => e.innerHTML).join(''), chat: chat.slice() };
}
const cells = (html) => html.split('<tr').slice(1).map(r => [...r.matchAll(/<t[hd][^>]*>([^<]*)</g)].map(m => m[1]));

test('getPlunder: EResourceType 1 tib, 2 crystal, 3 credits, 6 research; other types ignored', () => {
    assert.deepEqual(mod.getPlunder(200, 1), { tib: 10, cry: 20, cred: 30, rp: 60 });
    assert.deepEqual(mod.getPlunder(200, 1, false), { tib: 0, cry: 5, cred: 0, rp: 0 });
});

test('panel and chat: every resource under its own name', () => {
    const r = plunder([200, 200, 201]);
    assert.deepEqual(cells(r.html), [
        ['Unit', 'Lv', '#', 'Tib', 'Crystal', 'Credits', 'Research'],
        ['Bunker', '1', '2', '20', '40', '60', '120'],
        ['Wall', '1', '1', '0', '7', '0', '0'],
        ['Total', '20', '47', '60', '120'],
    ]);
    assert.deepEqual(r.chat, ['[ST] Plunder: Base Lvl 24 — Tib 20, Crystal 47, Credits 60, Research 120']);
});

test('no credits or research: only Tib and Crystal', () => {
    const r = plunder([201]);
    assert.deepEqual(cells(r.html)[0], ['Unit', 'Lv', '#', 'Tib', 'Crystal']);
    assert.deepEqual(r.chat, ['[ST] Plunder: Base Lvl 24 — Tib 0, Crystal 7']);
});
