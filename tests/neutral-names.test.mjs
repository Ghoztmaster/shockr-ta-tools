// This repo is public-facing: the name of a private sister project must not appear in it (5.56.1).
// Checks every tracked and new file that is not git-ignored, its path included. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const NAME = ['mehr', 'strom'].join('');   // in two parts, so this file passes its own check

/** "file:line" of every place the name occurs, any case. */
function hits(files, read) {
    return files.flatMap((f) => [
        ...(f.toLowerCase().includes(NAME) ? [`${f} (path)`] : []),
        ...read(f).split('\n').flatMap((line, i) => (line.toLowerCase().includes(NAME) ? [`${f}:${i + 1}`] : [])),
    ]);
}

test('the private project name appears nowhere in the repo', () => {
    // no git = a failing test, never a silent pass
    const files = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26 })
        .split('\0').filter((f) => f && existsSync(path.join(root, f)));
    assert.ok(files.includes('package.json') && files.includes('dist/shockr-ta-tools.user.js'), 'file list looks wrong');
    assert.deepEqual(hits(files, (f) => readFileSync(path.join(root, f), 'latin1')), []);
});

test('the check finds the name in any case, in text and in a path', () => {
    const upper = NAME.toUpperCase();
    assert.deepEqual(hits(['a.js', `${upper}.md`], (f) => (f === 'a.js' ? `x\n// ${upper} y` : '')), ['a.js:2', `${upper}.md (path)`]);
});
