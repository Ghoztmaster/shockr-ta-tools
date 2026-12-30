// Scan lock shared with other scripts on the page (lib/scanner-util.js, 5.56.1).
// Run: npm test
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const esbuild = require('esbuild');
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const KEY = '__taCityLock';

async function load() {
    const stubs = {
        main: 'export function chatMessage(m) { globalThis.__chat.push(m); }',
        'city-util': `export function getAllNearbyObjects() { return [1, 2, 3].map(id => ({ id, object: { Type: 2 } })); }
                      export async function waitForCity(id) { globalThis.__onLoad(id); return { get_Version: () => ++globalThis.__v, get_Id: () => id }; }`,
        'map-overlay': 'export function isWorldMapVisible() { return true; }',
    };
    const out = await esbuild.build({
        stdin: {
            contents: `export * from './lib/scanner-util.js';
                       export { LayoutScanner } from './plugins/layout-scanner.js';
                       export { AllianceScanner } from './plugins/alliance-scanner.js';`,
            resolveDir: root,
        },
        bundle: true, format: 'esm', write: false,
        plugins: [{
            name: 'stubs',
            setup(b) {
                b.onResolve({ filter: /(main|city-util|map-overlay)\.js$/ }, (a) => ({ path: a.path.match(/(main|city-util|map-overlay)/)[1], namespace: 'stub' }));
                b.onLoad({ filter: /.*/, namespace: 'stub' }, (a) => ({ contents: stubs[a.path] }));
            },
        }],
    });
    return import('data:text/javascript,' + encodeURIComponent(out.outputFiles[0].text));
}
const mod = await load();
const { acquireScanLock, releaseScanLock, scanLockHolder, scanBlocker } = mod;

let cur;
beforeEach(() => {
    delete globalThis[KEY];
    delete globalThis.__taRunActive;
    globalThis.__chat = [];
    globalThis.__v = globalThis.__v || 0;
    globalThis.__onLoad = () => {};
    cur = 99;
    globalThis.ClientLib = {
        Data: { MainData: { GetInstance: () => ({
            get_Cities: () => ({ get_CurrentCityId: () => cur, set_CurrentCityId(id) { cur = id; }, GetCity: () => null }),
            get_Alliance: () => ({ get_Id: () => 7, get_MemberDataAsArray: () => [{ Id: 42 }] }),
        }) } },
        Net: { CommunicationManager: { GetInstance: () => ({ SendSimpleCommand: (_n, _a, cb) => cb(null, { c: [1, 2, 3].map(i => ({ i })) }) }) }, CommandResult: {} },
    };
    globalThis.webfrontend = { phe: { cnc: { Util: { createEventDelegate: (_t, _c, fn) => fn } } } };
});

/** Timers run at once; `onWait` sees every wait of 5 s (the lock poll). */
async function fast(fn, onWait = () => {}) {
    const real = globalThis.setTimeout, { log, warn } = console;
    globalThis.setTimeout = (f, ms) => { if (ms === 5000) onWait(); queueMicrotask(f); return 0; };
    console.log = console.warn = () => {};   // extractScan has no real city here
    try { return await fn(); } finally { globalThis.setTimeout = real; Object.assign(console, { log, warn }); }
}
function scanner(Name, sent) {
    const commands = {};
    const s = new mod[Name]({ get: () => true, set() {} }, { register: (n, f) => { commands[n] = f; }, unregister() {} },
        { isConfigured: true, _url: 'x', flush: async () => {}, send: (p) => sent.push(p) }, { isIdle: true, on() {} }, { isPaused: false, on() {} });
    s.commands = commands;
    s.running = true;
    return s;
}

test('lock: visible to other scripts, respects theirs, releases only its own', () => {
    assert.equal(scanBlocker(), null);
    assert.equal(acquireScanLock('LayoutScanner'), true);
    assert.equal(globalThis[KEY], 'LayoutScanner');
    assert.equal(acquireScanLock('AllianceScanner'), false);
    releaseScanLock('AllianceScanner');
    assert.equal(scanLockHolder(), 'LayoutScanner');
    releaseScanLock('LayoutScanner');
    assert.equal(globalThis[KEY], null);

    globalThis[KEY] = 'prescan';
    assert.equal(acquireScanLock('LayoutScanner'), false);
    assert.equal(scanLockHolder(), 'prescan');
    releaseScanLock('LayoutScanner');
    assert.equal(globalThis[KEY], 'prescan', 'the lock of another script stays');
});

test('a run of an external optimizer blocks a start but is not a lock holder (TargetWatcher keeps working)', () => {
    globalThis.__taRunActive = () => true;
    assert.equal(acquireScanLock('LayoutScanner'), false);
    assert.equal(scanBlocker(), 'External optimizer');
    assert.equal(scanLockHolder(), null);
    globalThis.__taRunActive = () => { throw new Error('x'); };
    assert.equal(scanBlocker(), null, 'a broken check never blocks for good');
});

for (const [Name, auto, command] of [['LayoutScanner', '_autoScan', 'scan'], ['AllianceScanner', '_scanWhenFree', 'scanalliance']]) {
    test(`${Name}: waits for another script, then takes the lock; city back afterwards`, async () => {
        const s = scanner(Name, []);
        const seen = [];
        let waits = 0;
        globalThis[KEY] = 'prescan';
        globalThis.__onLoad = () => seen.push(globalThis[KEY]);
        const done = new Promise(r => { s.api.flush = async () => r(); });
        await fast(async () => {
            await s[auto]();
            await done;
            for (let i = 0; i < 50; i++) await null;
        }, () => { assert.equal(cur, 99, 'nothing switched while waiting'); if (++waits === 3) globalThis[KEY] = null; });
        assert.equal(waits, 3);
        assert.deepEqual(seen, [Name, Name, Name]);
        assert.equal(cur, 99);
        assert.equal(globalThis[KEY], null);
    });

    test(`${Name}: a base picked by the player during the scan stays selected`, async () => {
        const s = scanner(Name, []);
        globalThis.__onLoad = (id) => { if (id === 3) cur = 555; };
        await fast(() => s.scanAll({ manual: true }));
        assert.equal(cur, 555);
        assert.equal(globalThis[KEY], null);
    });

    test(`${Name}: manual command names the holder instead of starting`, async () => {
        const s = scanner(Name, []);
        await fast(() => s.start());
        clearInterval(s._scanInterval);
        globalThis[KEY] = 'prescan';
        s.commands[command]();
        assert.ok(globalThis.__chat.some(m => m.includes('prescan')), globalThis.__chat.join('|'));
        assert.equal(cur, 99);
    });
}
