// Server address in the register popup and the "not linked" message (5.57.0). Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const esbuild = require('esbuild');
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const chat = globalThis.__registerChat = [];
const out = await esbuild.build({
    stdin: {
        contents: `export * from './lib/auto-enroll.js'; export * from './lib/guide-link.js'; export { initI18n, t } from './lib/i18n.js';
            export { RegisterPanel } from './lib/register-panel.js'; export { LayoutScanner } from './plugins/layout-scanner.js';`,
        resolveDir: root,
    },
    bundle: true, format: 'esm', write: false,
    plugins: [{
        name: 'stub-main',
        setup(b) {
            b.onResolve({ filter: /lib\/main\.js$/ }, () => ({ path: 'main', namespace: 'stub' }));
            b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({ contents: 'export function chatMessage(m) { globalThis.__registerChat.push(m); }' }));
        },
    }],
});
const mod = await import('data:text/javascript,' + encodeURIComponent(out.outputFiles[0].text));
const DEFAULT = 'https://packetlab.nl/shockr';
const language = (lang) => mod.initI18n({ get: (k, d) => (k === 'language' ? lang : d) });

function fakeConfig(data = {}) {
    return { data, get: (k, d) => (data[k] !== undefined ? data[k] : d), set: (k, v) => { if (v === undefined) delete data[k]; else data[k] = v; } };
}

test('normalizeServerUrl: scheme added, code dropped, non-addresses refused', () => {
    assert.equal(mod.normalizeServerUrl(` ${DEFAULT} `), DEFAULT);
    assert.equal(mod.normalizeServerUrl('packetlab.nl/shockr'), DEFAULT);
    assert.equal(mod.normalizeServerUrl(`${DEFAULT}?code=ABC#x`), DEFAULT);
    for (const bad of ['', '  ', 'a b', 'ftp://x.nl', 'javascript:alert(1)']) assert.equal(mod.normalizeServerUrl(bad), '', bad);
});

test('withServerUrl: stored before the request, kept only on success', async () => {
    const config = fakeConfig();
    let during;
    const run = (ok) => async () => { during = config.data['api.url']; return { ok, message: 'x' }; };
    await mod.withServerUrl(config, 'https://typo.example', run(false));
    assert.equal(during, 'https://typo.example/');
    assert.ok(!('api.url' in config.data));
    await mod.withServerUrl(config, DEFAULT, run(true));
    assert.equal(config.data['api.url'], DEFAULT);
    await mod.withServerUrl(config, undefined, run(true));
    assert.equal(config.data['api.url'], DEFAULT);
    let called = false;
    assert.deepEqual(await mod.withServerUrl(config, 'a b', async () => { called = true; }), { ok: false, message: 'registerBadUrl' });
    assert.equal(called, false);
});

/** Just enough DOM for the panel. */
function fakeDocument() {
    const el = (tag) => ({
        tag, style: {}, children: [], listeners: {}, value: '',
        append(...c) { this.children.push(...c); }, appendChild(c) { this.children.push(c); },
        addEventListener(type, fn) { this.listeners[type] = fn; },
        remove() {}, focus() {}, select() {},
    });
    globalThis.document = { createElement: el, body: { appendChild() {}, contains: () => true } };
}

test('popup: asks for the server address when it is not set, filled in, and passes it on', async () => {
    fakeDocument();
    language('de');
    const calls = [];
    const failed = async (...args) => { calls.push(args); return { ok: false, message: 'registerInvalidCode' }; };
    const panel = new mod.RegisterPanel(failed, { onRestore: failed, askServerUrl: () => DEFAULT });
    panel.open();
    assert.equal(panel._urlInput.value, DEFAULT);
    const form = panel._panel.children.find(c => c.tag === 'form');
    assert.deepEqual(form.children.map(c => c.tag), ['div', 'label', 'input', 'label', 'input', 'button']);
    const submit = (f) => { f.listeners.submit({ preventDefault() {} }); return new Promise(r => setTimeout(r)); };
    panel._input.value = 'CODE';
    await submit(form);
    panel._restoreInput.value = 'KEY';
    await submit(panel._restoreBlock.children.find(c => c.tag === 'form'));
    assert.deepEqual(calls, [['CODE', false, DEFAULT], ['KEY', DEFAULT]]);
    panel._urlInput.value = ' ';
    await submit(form);
    assert.equal(calls.length, 2, 'an empty address is not sent');
});

test('popup: api.url set -> no address field', async () => {
    fakeDocument();
    const calls = [];
    const panel = new mod.RegisterPanel(async (...a) => { calls.push(a); return { ok: false, message: 'registerInvalidCode' }; }, { askServerUrl: () => '' });
    panel.open();
    assert.equal(panel._urlInput, null);
    panel._input.value = 'CODE';
    panel._panel.children.find(c => c.tag === 'form').listeners.submit({ preventDefault() {} });
    assert.deepEqual(calls, [['CODE', false, undefined]]);
});

test('LayoutScanner without a key: both options and the guide in the player\'s language', async () => {
    for (const lang of ['en', 'de', 'nl']) {
        language(lang);
        chat.length = 0;
        await new mod.LayoutScanner({}, { register() {} }, { isConfigured: false }, {}, {}).start();
        assert.equal(chat.length, 1);
        assert.ok(chat[0].includes('/st register') && chat[0].includes('/st plugin disable LayoutScanner'));
        assert.ok(chat[0].includes(`href="https://packetlab.nl/shockr/install?lang=${lang}#server"`), chat[0]);
        assert.ok(!chat[0].includes('{guide}'));
    }
    assert.ok(readFileSync(path.join(root, 'INSTALL_GUIDE.html'), 'utf8').includes('id="server"'));
});

test('chat line after a registration', () => {
    language('de');
    assert.equal(mod.t('registerSuccessChat'), 'Registriert ✓ – Schlüssel gespeichert');
});
