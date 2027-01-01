// Website banner (server/static/announcements.js) and the notices on /info (info.html). Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const STATIC = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'server', 'static');
const read = (f) => readFileSync(path.join(STATIC, f), 'utf8');

const RELEASE = { version: '9.1.0', message: { en: 'New release' }, type: 'info' };
const NOTICE = { message: { en: 'Maintenance' }, type: 'warning' };

function element(tag) {
    const el = { tag, id: '', className: '', hidden: false, kids: [], text: '' };
    Object.defineProperty(el, 'textContent', {
        get: () => el.text + el.kids.map(k => (typeof k === 'string' ? k : k.textContent)).join(''),
        set: (v) => { el.text = v; el.kids = []; },
    });
    el.append = (...k) => el.kids.push(...k);
    el.appendChild = (k) => el.kids.push(k);
    el.replaceChildren = (...k) => { el.text = ''; el.kids = k; };
    return el;
}

async function banner(announcements) {
    let box = null;
    const document = {
        readyState: 'complete', head: element('head'), createElement: element, addEventListener() {},
        getElementById: () => box, querySelector: () => ({ after: (b) => { box = b; } }),
    };
    // the real i18n.js, so a wrong function name or key fails here
    const ctx = vm.createContext({
        document: { ...document, documentElement: { dataset: {} }, querySelectorAll: () => [], dispatchEvent() {} },
        fetch: async () => ({ ok: true, json: async () => ({ announcements }) }),
        localStorage: { getItem: () => 'en', setItem() {} }, navigator: { language: 'en' }, CustomEvent: class {},
    });
    ctx.window = ctx;
    vm.runInContext(read('i18n.js'), ctx);
    vm.runInContext(read('announcements.js'), ctx);
    await new Promise(r => setTimeout(r, 0));
    return box;
}

test('banner: release with version and a link to the changelog, notice without', async () => {
    const box = await banner([RELEASE, NOTICE]);
    assert.deepEqual(box.kids.map(k => k.textContent), ['📢 v9.1.0 — New release All changes →', '📢 Maintenance']);
    assert.equal(box.kids[0].kids[1].href, 'info#secVersion');
    assert.match(read('info.html'), /<section id="secVersion">/);
    assert.equal(await banner([]), null);
});

test('/info: only real notices, no section without them', () => {
    const src = /function renderAnnouncements\(\) \{[\s\S]*?\n\}/.exec(read('info.html'))[0];
    const show = (announcements) => {
        const els = { secAnnouncements: element('section'), announcements: element('div') };
        vm.runInNewContext(`${src}\nrenderAnnouncements();`, {
            info: announcements && { announcements }, pick: (m) => m.en, document: { getElementById: (id) => els[id] },
            el: (tag, cls, text) => Object.assign(element(tag), { className: cls, textContent: text }),
        });
        return [els.secAnnouncements.hidden, els.announcements.textContent];
    };
    assert.deepEqual(show([RELEASE]), [true, '']);
    assert.deepEqual(show([RELEASE, NOTICE]), [false, '📢 Maintenance']);
    assert.deepEqual(show(null), [true, '']);
});

test('the link text exists in en, de and nl', () => {
    assert.equal(read('i18n.js').match(/bannerAllChanges: '/g).length, 3);
    assert.doesNotMatch(read('i18n.js') + read('info.html'), /infoNoAnnouncements/);
});
