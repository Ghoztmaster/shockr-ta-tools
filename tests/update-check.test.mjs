// New-version notice (lib/update-check.js, lib/update-panel.js, GM_info hand-over in lib/bootstrap.js), 5.56.0.
// Run: npm test
import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { compareVersions, fetchVersion, changesFor, ownVersion, UpdateNotifier, CHECK_INTERVAL_MS } from '../lib/update-check.js';
import { UpdatePanel } from '../lib/update-panel.js';
import { initI18n, t } from '../lib/i18n.js';

const answer = (version, extra = {}) => ({ version, date: '2027-01-01', important: false,
    changelog: [{ version, changes: { en: ['one', 'two'], nl: ['een'] } }], ...extra });

/** fetch stub: `state.body` is the answer, `state.status` 'throw' = network error. */
function server(body) {
    const state = { body, status: 200, calls: [] };
    state.fetch = async (url, opts) => {
        state.calls.push({ url, opts });
        if (state.status === 'throw') throw new TypeError('Failed to fetch');
        return { ok: state.status === 200, status: state.status, json: async () => state.body };
    };
    return state;
}

function fakeConfig(data = {}, isNew = false) {
    return { data, isNew, get(k) { return data[k]; }, set(k, v) { data[k] = v; } };
}

function notifier(srv, config, current = '5.56.0') {
    const log = [];
    const n = new UpdateNotifier({
        config, current, getUrl: () => 'https://x/shockr/', fetchFn: srv.fetch,
        onNewVersion: v => log.push(`chat ${v}`),
        onPending: v => log.push(`dot ${v}`),
        onImportant: i => log.push(`popup ${i.version}`),
        onUpdated: v => log.push(`updated ${v}`),
    });
    return { n, log };
}

async function quiet(fn) {
    const lines = [];
    const m = mock.method(console, 'log', (...a) => lines.push(a.join(' ')));
    try { await fn(); } finally { m.mock.restore(); }
    return lines;
}

test('compareVersions is numeric per part, not a string compare', () => {
    assert.ok(compareVersions('5.26.0', '5.9.0') > 0, '5.26 > 5.9');
    assert.ok(compareVersions('5.9.0', '5.26.0') < 0);
    assert.equal(compareVersions('5.26.0', '5.26.0'), 0);
    assert.equal(compareVersions('5.26', '5.26.0'), 0, 'missing part = 0');
    assert.ok(compareVersions('6.0.0', '5.99.99') > 0);
    assert.ok(compareVersions('5.26.1', '5.26.0') > 0);
    assert.ok(compareVersions('v5.27.0', '5.26.0') > 0, 'leading v ignored');
    assert.ok(compareVersions('', '5.26.0') < 0, 'empty = 0.0.0');
});

test('fetchVersion: GET {api.url}/api/version, that version\'s changes, strict important', async () => {
    const srv = server(answer('5.57.0', { important: true }));
    assert.deepEqual(await fetchVersion('https://x/shockr/', srv.fetch),
        { version: '5.57.0', important: true, changes: { en: ['one', 'two'], nl: ['een'] } });
    assert.equal(srv.calls[0].url, 'https://x/shockr/api/version', 'trailing slash stripped');
    assert.equal(srv.calls[0].opts.method, 'GET');
    srv.body = { version: '5.57.0', important: 'true' };
    assert.deepEqual(await fetchVersion('https://x', srv.fetch), { version: '5.57.0', important: false, changes: {} });
});

test('changesFor: the player\'s language, else English, else empty', () => {
    const c = { en: ['one'], nl: ['een'], de: [] };
    assert.deepEqual(changesFor(c, 'nl'), ['een']);
    assert.deepEqual(changesFor(c, 'de'), ['one']);
    assert.deepEqual(changesFor(undefined, 'de'), []);
});

test('newer: chat line and dot; the line once per version, also after a reload', async () => {
    const srv = server(answer('5.57.0'));
    const config = fakeConfig();
    const a = notifier(srv, config);
    await a.n.check();
    await a.n.check();
    assert.deepEqual(a.log, ['dot 5.57.0', 'chat 5.57.0', 'dot 5.57.0']);
    const b = notifier(srv, config);           // reload
    await b.n.check();
    assert.deepEqual(b.log, ['dot 5.57.0']);
    srv.body = answer('5.58.0');
    await b.n.check();
    assert.deepEqual(b.log.slice(1), ['dot 5.58.0', 'chat 5.58.0']);
});

test('equal or older on the server: nothing shown', async () => {
    for (const v of ['5.56.0', '5.9.0']) {
        const { n, log } = notifier(server(answer(v)), fakeConfig());
        await n.check();
        assert.deepEqual(log, ['dot null'], v);
    }
});

test('important: popup once per page load, again after a reload', async () => {
    const srv = server(answer('5.57.0', { important: true }));
    const config = fakeConfig();
    const a = notifier(srv, config);
    await a.n.check();
    await a.n.check();
    assert.deepEqual(a.log.filter(l => l.startsWith('popup')), ['popup 5.57.0']);
    const b = notifier(srv, config);
    await b.n.check();
    assert.deepEqual(b.log, ['dot 5.57.0', 'popup 5.57.0'], 'no second chat line');
});

test('failure: nothing shown, a known dot stays, one console line', async () => {
    const bad = [['throw', null], [503, {}], [429, {}], [200, null], [200, { version: null, changelog: [] }], [200, { version: '<b>9</b>' }]];
    for (const [status, body] of bad) {
        const srv = server(body);
        srv.status = status;
        const { n, log } = notifier(srv, fakeConfig());
        const lines = await quiet(() => n.check());
        assert.deepEqual(log, [], String(status));
        assert.equal(lines.length, 1);
        assert.match(lines[0], /^\[ST\] Update check failed: /);
    }
});

test('start: checks at once and then every hour; stop ends it', async () => {
    mock.timers.enable({ apis: ['setInterval'] });
    try {
        const srv = server(answer('5.56.0'));
        const { n } = notifier(srv, fakeConfig());
        await n.start();
        assert.equal(CHECK_INTERVAL_MS, 3600 * 1000);
        assert.equal(srv.calls.length, 1);
        mock.timers.tick(CHECK_INTERVAL_MS);
        mock.timers.tick(CHECK_INTERVAL_MS);
        assert.equal(srv.calls.length, 3);
        n.stop();
        mock.timers.tick(CHECK_INTERVAL_MS);
        assert.equal(srv.calls.length, 3);
    } finally {
        mock.timers.reset();
    }
});

test('after an update: one line, not on a fresh install, a downgrade or the next load', async () => {
    const run = async (data, isNew) => {
        const config = fakeConfig(data, isNew);
        const { n, log } = notifier(server(answer('5.56.0')), config);
        await n.start();
        n.stop();
        assert.equal(config.data['update.lastversion'], '5.56.0');
        return log.filter(l => l.startsWith('updated'));
    };
    assert.deepEqual(await run({ 'update.lastversion': '5.55.0' }), ['updated 5.56.0']);
    assert.deepEqual(await run({}, false), ['updated 5.56.0'], 'existing install from before 5.56.0');
    assert.deepEqual(await run({}, true), [], 'fresh install');
    assert.deepEqual(await run({ 'update.lastversion': '5.56.0' }), []);
    assert.deepEqual(await run({ 'update.lastversion': '5.60.0' }), []);
});

test('bootstrap hands the GM_info version to the bundle; ownVersion falls back without it', () => {
    const code = fs.readFileSync(new URL('../lib/bootstrap.js', import.meta.url), 'utf8');
    const run = (extra) => {
        const ctx = { console: { warn() {}, error() {} }, ...extra };
        const script = { remove() {} };
        ctx.document = { createElement: () => script, head: { appendChild: (s) => vm.runInContext(s.textContent, ctx) } };
        vm.createContext(ctx);
        vm.runInContext(`${code}\nstBootstrap(function (__stInfo) { globalThis.seen = __stInfo; });`, ctx);
        return { ...ctx.seen };
    };
    assert.deepEqual(run({ GM_info: { script: { version: '5.56.0' } } }), { version: '5.56.0' });
    assert.deepEqual(run({}), { version: '' });
    assert.equal(ownVersion('5.1.0'), '5.1.0');
    globalThis.__stInfo = { version: '5.56.0' };
    try { assert.equal(ownVersion('5.1.0'), '5.56.0'); } finally { delete globalThis.__stInfo; }
});

test('popup: changelog as text, Update now links to the script, Later and Escape close', () => {
    const make = (tag) => ({
        tag, style: {}, children: [], on: {}, textContent: '',
        append(...c) { this.children.push(...c); },
        appendChild(c) { this.children.push(c); c.parent = this; },
        remove() { this.parent.children = this.parent.children.filter(c => c !== this); },
        addEventListener(type, fn) { this.on[type] = fn; },
        removeEventListener(type) { delete this.on[type]; },
    });
    const document = make('document');
    document.createElement = make;
    document.body = make('body');
    globalThis.document = document;
    initI18n({ get: () => 'nl' });
    const all = (n) => n.children.flatMap(c => [c, ...all(c)]);
    const panel = new UpdatePanel();
    const show = () => panel.show({ version: '5.57.0', changes: ['<img src=x>', 'twee'], url: 'https://dl/x.user.js' });

    show();
    show();
    assert.equal(document.body.children.length, 1, 'never two');
    const nodes = all(document.body);
    assert.deepEqual(nodes.filter(n => n.tag === 'li').map(n => n.textContent), ['<img src=x>', 'twee']);
    const link = nodes.find(n => n.tag === 'a');
    assert.deepEqual([link.textContent, link.href, link.target], ['Nu bijwerken', 'https://dl/x.user.js', '_blank']);
    assert.ok(nodes.some(n => n.textContent.includes('F5')));
    nodes.find(n => n.textContent === 'Later').on.click();
    assert.equal(document.body.children.length, 0);
    show();
    document.on.keydown({ key: 'Escape' });
    assert.equal(document.body.children.length, 0);
    assert.equal(document.on.keydown, undefined, 'no listener left');
});

test('texts: reload hint and link placeholder in every language', () => {
    for (const lang of ['en', 'de', 'nl']) {
        initI18n({ get: () => lang });
        const line = t('updateAvailable', { version: '5.57.0' });
        assert.match(line, /5\.57\.0/);
        assert.match(line, /\{link\}/);
        assert.match(line, /F5/);
        assert.match(line, /24/);
    }
});
