// CampTracker (plugins/camp-tracker.js): vanished targets and the spawn line (5.59.0). Run: npm test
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
        stdin: { contents: `export * from './plugins/camp-tracker.js';`, resolveDir: root },
        bundle: true, format: 'esm', write: false,
        plugins: [{
            name: 'stub-main',
            setup(b) {
                b.onResolve({ filter: /lib\/main\.js$/ }, () => ({ path: 'main', namespace: 'stub' }));
                b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({ contents: 'export function chatMessage(m) { globalThis.__chat.push(m); }' }));
            },
        }],
    });
    return import('data:text/javascript,' + encodeURIComponent(out.outputFiles[0].text));
}
const mod = await load();

function fakeGame(cells) {
    globalThis.__chat = [];
    const city = { get_LvlOffense: () => 50, get_PosX: () => 190, get_PosY: () => 300 };
    globalThis.ClientLib = {
        Data: { MainData: { GetInstance: () => ({
            get_Cities: () => ({ get_AllCities: () => ({ d: { 1: city } }) }),
            get_Server: () => ({ get_MaxAttackDistance: () => 10, get_WorldId: () => 477 }),
            get_World: () => ({ GetObjectFromPosition: (x, y) => cells[`${x}:${y}`] || null }),
        }) } },
        Vis: { VisMain: { GetInstance: () => ({
            get_Region: () => ({ get_GridWidth: () => 1, get_GridHeight: () => 1, get_ViewHeight: () => 0, get_ViewWidth: () => 0 }),
            ScreenPosFromWorldPosX: () => -1, ScreenPosFromWorldPosY: () => -1,
        }) } },
    };
    globalThis.webfrontend = { gui: { util: { BBCode: { clrLink: '#fff' } } } };
    globalThis.document = { createElement: () => ({ style: {}, remove() {}, setAttribute() {}, getAttribute: () => null }), querySelector: () => null };
}
const camp = (id, type = 3) => ({ Type: 3, $Id: id, $CampType: type, $Level: 51 });

test('spawn after a destroyed target: the line goes out with the vanished target attached', () => {
    const cells = { '190:305': camp(10), '188:301': camp(9), '185:300': { Type: 2, $Id: 5 }, '191:300': { Type: 1, $Id: 3 } };
    fakeGame(cells);
    const p = new mod.CampTracker({ get: (k, d) => d }, {}, null);
    const announced = [];
    let hooks = 0;
    p._repop.announce = (spawn, html) => announced.push({ spawn, html });
    p.onTargetGone = () => hooks++;

    p._doUpdate();
    p._doUpdate();
    assert.deepEqual([announced.length, hooks], [0, 0], 'first load is quiet');

    cells['188:301'] = camp(9, 0);                    // destroyed: stays on the map with $CampType 0
    delete cells['191:300'];                          // a player base moving away is not a target
    cells['191:306'] = camp(11);
    p._doUpdate();
    assert.equal(hooks, 1);
    assert.equal(announced.length, 1);
    const { spawn, html } = announced[0];
    assert.deepEqual([spawn.id, spawn.type, spawn.x, spawn.y], [11, 'outpost', 191, 306]);
    assert.deepEqual(spawn.gone.map(g => [g.id, g.type, g.x, g.y]), [[9, 'outpost', 188, 301]]);
    assert.match(html, /New L51 .*191:306/);

    cells['185:300'] = { Type: 4, $Id: 5 };           // Forgotten base -> ruin
    p._doUpdate();
    assert.equal(hooks, 2);
    p._trackGone(new Map(), Date.now() + 11000);
    assert.ok(!p._gone.some(g => g.id === 9), 'older than 10 s is forgotten');
});

test('without a server the line is the same as before', () => {
    const cells = {};
    fakeGame(cells);
    const p = new mod.CampTracker({ get: (k, d) => d }, {}, null);
    p._doUpdate();
    cells['191:306'] = camp(11);
    p._doUpdate();
    assert.equal(__chat.length, 1);
    assert.match(__chat[0], /^\[ST\] .*191:306<\/a>$/);
});
