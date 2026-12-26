/**
 * Layouts page (server/static/layouts.html): the Growth column follows the
 * "Sort by" tab. Runs the page's own inline script and the real i18n.js
 * against a minimal DOM stub.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const read = f => readFileSync(new URL(`../server/static/${f}`, import.meta.url), 'utf8');

const base = (cityId, growthTib, growthCry, growth) => ({
    cityId, name: 'b' + cityId, owner: '', type: 'camp', x: cityId, y: 1, level: 20, cp: null,
    layout: Array(16).fill('000000000'), growthTib, growthCry, growth, power8: 0,
    tibSpots: [0, 0, 0, 0, 0], crySpots: [0, 0, 0, 0, 0], mixSpots: [0, 0, 0, 0, 0],
    cyRow: null, cyCol: null, dfRow: null, lootTib: null, lootCrystal: null, lootCredits: null,
    status: 'free', claimedBy: [], scannedBy: 'A', scannedAt: 1,
});
// Every variant gives a different order
const BASES = [base(1, 9, 1, 10), base(2, 5, 7, 12), base(3, 2, 9, 11)];

function element(props = {}) {
    let text = '';
    const el = {
        value: '', checked: false, hidden: false, innerHTML: '', dataset: {}, style: {}, handlers: {},
        classList: { add() {}, remove() {}, toggle() {} },
        addEventListener(type, fn) { el.handlers[type] = fn; },
        querySelectorAll: () => [], querySelector: () => null,
        setAttribute() {}, getAttribute: () => null, appendChild() {}, remove() {},
        ...props,
    };
    Object.defineProperty(el, 'textContent', {
        get: () => text,
        set(v) { text = v; el.innerHTML = String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); },
    });
    return el;
}

async function openPage(lang) {
    const els = {};
    const store = { shockr_lang: lang };
    const document = {
        documentElement: element(), head: element(), body: element(), readyState: 'complete', title: '',
        getElementById: id => (els[id] ??= element()),
        createElement: () => element(),
        querySelector: () => null,
        querySelectorAll: sel => sel === 'input[data-type]' ? [element({ checked: true, dataset: { type: 'camp' } })] : [],
        addEventListener() {}, dispatchEvent() {},
    };
    const ctx = vm.createContext({
        document, console, URLSearchParams, navigator: { language: lang },
        location: { search: '', pathname: '/layouts' },
        CustomEvent: class {}, Event: class {},
        localStorage: { getItem: k => store[k] ?? null, setItem(k, v) { store[k] = v; } },
        fetch: async () => ({ ok: true, json: async () => ({ bases: BASES, ownBases: [], worlds: [1], worldId: 1 }) }),
    });
    ctx.window = ctx;
    vm.runInContext(read('i18n.js'), ctx);
    vm.runInContext([...read('layouts.html').matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1], ctx);
    await new Promise(r => setImmediate(r));

    return {
        tab: t => els.tabs.handlers.click({ target: { closest: () => ({ dataset: { tab: t } }) } }),
        sortGrowth: () => els.thead.handlers.click({ target: { closest: () => ({ dataset: { sort: 'growth' } }) } }),
        cards: () => els.layoutsBtn.handlers.click(),
        head: () => {
            const m = els.thead.innerHTML.match(/<th[^>]*data-sort="growth"(?: title="([^"]*)")?>([^<]*)/);
            return { tip: m[1], label: m[2].replace(/ [▲▼]$/, '') };
        },
        order: () => [...els.tbody.innerHTML.matchAll(/data-city="(\d+)"/g)].map(m => +m[1]),
        table: () => els.tbody.innerHTML,
        grid: () => els.layoutGrid.innerHTML,
    };
}

const CASES = [
    ['tib', '(Tib)', [1, 2, 3], ['9.0', '5.0', '2.0']],
    ['cry', '(Cry)', [3, 2, 1], ['9.0', '7.0', '1.0']],
    ['mix', '(Tib+Cry)', [2, 3, 1], ['12.0', '11.0', '10.0']],
    ['power', '(Tib+Cry)', [2, 3, 1], ['12.0', '11.0', '10.0']],
    ['attack', '(Tib+Cry)', [2, 3, 1], ['12.0', '11.0', '10.0']],
];

test('growth column: header, values and sorting follow the tab', async () => {
    const page = await openPage('en');
    for (const [tab, variant, order, values] of CASES) {
        page.tab(tab);
        page.sortGrowth();
        assert.equal(page.head().label, 'Growth ' + variant, tab);
        assert.deepEqual(page.order(), order, tab);
        const at = values.map(v => page.table().indexOf(`<td class="num ">${v}</td>`));
        assert.ok(at.every((p, i) => p >= 0 && (i === 0 || p > at[i - 1])), `${tab}: ${values}`);
        page.sortGrowth();
        assert.deepEqual(page.order(), [...order].reverse(), tab + ' ascending');
    }
});

test('growth header and tooltip name the variant in en, de and nl', async () => {
    for (const [lang, cry] of [['en', 'Cry'], ['de', 'Krist'], ['nl', 'Cry']]) {
        const page = await openPage(lang);
        const tips = new Set();
        for (const [tab, label] of [['tib', 'Tib'], ['cry', cry], ['mix', 'Tib+' + cry]]) {
            page.tab(tab);
            assert.equal(page.head().label, `Growth (${label})`, `${lang} ${tab}`);
            assert.ok(page.head().tip && !page.head().tip.startsWith('ly'), `${lang} ${tab} tooltip`);
            tips.add(page.head().tip);
        }
        assert.equal(tips.size, 3, lang);
    }
});

test('layout cards show the same growth variant', async () => {
    const page = await openPage('en');
    page.cards();
    for (const [tab, , , values] of CASES) {
        page.tab(tab);
        for (const v of values) assert.ok(page.grid().includes(`>G ${v}<`), `${tab}: ${v}`);
    }
});
