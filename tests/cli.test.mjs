// /st command recognition (lib/st-command.js, lib/cli.js), the import panel's hint for a
// pasted command and the language list in the Config panel (lib/config-transfer.js).
// Run: npm test
import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const esbuild = require('esbuild');
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

const out = await esbuild.build({
    stdin: {
        contents: `export * from './lib/st-command.js'; export { Cli } from './lib/cli.js'; export { initI18n, t } from './lib/i18n.js';`,
        resolveDir: root,
    },
    bundle: true, format: 'esm', write: false,
    plugins: [{
        name: 'stub-main',
        setup(b) {
            b.onResolve({ filter: /(^|\/)main\.js$/ }, () => ({ path: 'main', namespace: 'stub' }));
            b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({ contents: 'export function chatMessage(m) { globalThis.__chat.push(m); }' }));
        },
    }],
});
const mod = await import('data:text/javascript,' + encodeURIComponent(out.outputFiles[0].text));

function el(tag) {
    const l = {};
    return {
        tag, style: {}, children: [], value: '',
        addEventListener(type, fn) { (l[type] = l[type] || []).push(fn); },
        fire(type, ev = {}) { for (const fn of l[type] || []) fn({ stopPropagation() {}, ...ev }); },
        append(...cs) { this.children.push(...cs); },
        appendChild(c) { this.children.push(c); return c; },
        remove() {}, focus() {}, select() {},
    };
}
const find = (node, tag) => (node.children || []).flatMap(c => [...(c.tag === tag ? [c] : []), ...find(c, tag)]);

function setup(data = {}) {
    globalThis.__chat = [];
    globalThis.document = { createElement: el, body: el('body') };
    const input = el('input');
    const dom = { getDomElement: () => input };
    globalThis.qx = { core: { Init: { getApplication: () => ({ getChat: () => ({ getChatWidget: () => ({ getEditable: () => ({ getContentElement: () => dom }) }) }) }) } } };
    const config = {
        data,
        get(k, d) { const v = data[k.toLowerCase()]; return v !== undefined ? v : d; },
        set(k, v) { data[k.toLowerCase()] = v; },
        save() {},
    };
    mod.initI18n(config);
    const cli = new mod.Cli(config);
    cli.start();
    const enter = (text) => {
        input.value = text;
        let prevented = false;
        input.fire('keydown', { key: 'Enter', preventDefault() { prevented = true; } });
        return prevented;
    };
    return { cli, config, input, enter };
}

test('a line that starts with /st runs, also after spaces', () => {
    for (const line of ['/st config set language de', '   /st config set language de']) {
        const { config, input, enter } = setup();
        assert.equal(enter(line), true, line);
        assert.equal(config.data.language, 'de');
        assert.equal(input.value, '');
    }
});

test('/st further on in a chat message is not a command', () => {
    for (const line of ['"/st config set language de" ohne die Anführungszeichen', 'tippe /st config set language de',
        '[ST] /st config set language de', '/stconfig set language de', '/story config set language de']) {
        const { config, input, enter } = setup();
        assert.equal(enter(line), false, line);
        assert.equal(config.data.language, undefined, line);
        assert.equal(input.value, line, 'left for the game to send');
    }
});

test('"st config" without the slash goes out as chat, with a local hint; ordinary chat gives none', () => {
    mock.timers.enable({ apis: ['setTimeout'] });
    try {
        const { config, enter } = setup();
        assert.equal(enter('st config set language de'), false);
        mock.timers.tick(100);
        assert.equal(config.data.language, undefined);
        assert.equal(globalThis.__chat.length, 1);
        assert.match(globalThis.__chat[0], /Did you mean \/st config\?/);
        for (const line of ['st pauli gewinnt', 'st', 'best config ever', 'hello st config']) assert.equal(enter(line), false);
        mock.timers.tick(100);
        assert.equal(globalThis.__chat.length, 1);
    } finally {
        mock.timers.reset();
    }
});

test('import: a pasted command gets its own message in each language, other text the old one', () => {
    for (const lang of ['en', 'de', 'nl']) {
        const { cli } = setup({ language: lang });
        for (const text of ['/st config set language de', '"/st config set language de"', '„/st help“', 'st config export']) {
            assert.deepEqual(cli._importConfig(text), { ok: false, message: mod.t('configImportIsCommand') }, text);
        }
        assert.equal(cli._importConfig('hello').message, mod.t('configImportInvalid'));
        assert.equal(cli._importConfig('{"st-config":{"a":1}}').ok, true);
    }
});

test('Config panel: the language list shows the current language and applies at once', () => {
    const { cli, config } = setup({ language: 'nl' });
    cli.openConfigMenu();
    const [select] = find(cli._transferPanel._panel, 'select');
    assert.equal(select.value, 'nl');
    assert.deepEqual(select.children.map(o => [o.value, o.textContent]), [['en', 'English'], ['de', 'Deutsch'], ['nl', 'Nederlands']]);
    select.value = 'de';
    select.fire('change');
    assert.equal(config.data.language, 'de');
    assert.deepEqual(globalThis.__chat, ['[ST] Sprache: Deutsch']);
    assert.ok(find(cli._transferPanel._panel, 'button').some(b => b.textContent === 'Importieren'), 'panel redrawn in German');
});
