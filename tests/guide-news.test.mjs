// Release check: the version in package.json must be in the "Nieuw / Was ist neu / What's new"
// list of INSTALL_GUIDE.html, in all three languages. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(path.join(root, f), 'utf8');
const TITLES = { nl: 'Nieuw', de: 'Was ist neu', en: 'What’s new' };

/** Languages whose news list has no heading for `version`; a range (v5.47.0–5.50.0) counts for both ends. */
function missing(html, version) {
    return Object.entries(TITLES).filter(([lang, title]) => {
        const start = html.indexOf(`<h2>${title}</h2>`);
        assert.ok(start >= 0, `news list not found: ${lang}`);
        const end = html.indexOf('<div data-lang=', start);
        const list = html.slice(start, end < 0 ? undefined : end);
        const versions = [...list.matchAll(/<h3>v([\d.]+)(?:–([\d.]+))?[\s<]/g)].flatMap((m) => [m[1], m[2]]);
        return !versions.includes(version);
    }).map(([lang]) => lang);
}

test('the install guide lists the current version as new, in nl/de/en', () => {
    const { version } = JSON.parse(read('package.json'));
    assert.deepEqual(missing(read('INSTALL_GUIDE.html'), version), [],
        `INSTALL_GUIDE.html: add v${version} to the "Nieuw" list in these languages`);
});

test('the check finds a missing version, per language', () => {
    const list = (lang, v) => `<div data-lang="${lang}"><h2>${TITLES[lang]}</h2><h3>v${v} <span>x</span></h3></div>`;
    const html = list('nl', '1.2.0') + list('de', '1.1.0') + list('en', '1.1.0–1.2.0');
    assert.deepEqual(missing(html, '1.2.0'), ['de']);
    assert.deepEqual(missing(html, '1.2'), ['nl', 'de', 'en']);
});
