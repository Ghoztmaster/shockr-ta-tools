// Player name behind the spawn line (lib/repop.js, CampTracker). Run: npm test
import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import { matchRepop, missReason, repopText, RepopNames } from '../lib/repop.js';

const T = 1_798_700_000_000;
const kill = (over) => ({ playerName: 'Ellli4253', targetType: 'outpost', targetX: 190, targetY: 300, targetId: 77, timestamp: T - 1000, ...over });
const spawn = (over) => ({ id: 99, type: 'outpost', x: 191, y: 306, at: T, gone: [], ...over });

const text = (s, rows, opts) => repopText(matchRepop(s, rows, opts));
const gone = [{ id: 77, type: 'outpost', x: 190, y: 300 }];

test('time and tunnel: name with a question mark', () => {
    assert.deepEqual(matchRepop(spawn(), [kill()]), { names: ['Ellli4253'], sure: false, by: 'tunnel', deltaMs: 1000 });
    assert.equal(text(spawn(), [kill()]), 'Ellli4253?');
    assert.equal(text(spawn(), [kill({ timestamp: T - 6000 })]), 'Ellli4253?');      // watched the own battle: 5 s later
    assert.equal(text(spawn(), [kill({ timestamp: T - 11000 })]), '');
    assert.equal(text(spawn(), [kill({ timestamp: T + 3000 })]), '');
});

test('PC clock 40 s slow: corrected with the server time', () => {
    const s = spawn({ at: T - 40000 });
    assert.equal(matchRepop(s, [kill()]), null);
    assert.equal(matchRepop(s, [kill()], { offset: 40000 }).deltaMs, 1000);
});

test('same target, nobody else: name without reservation, battle time does not matter', () => {
    assert.equal(text(spawn({ gone }), [kill()]), 'Ellli4253');
    assert.equal(text(spawn({ gone }), [kill({ timestamp: T + 70000 })]), 'Ellli4253');
    assert.equal(text(spawn({ gone }), [kill({ targetId: undefined })]), 'Ellli4253');     // no id: coordinates
    assert.equal(text(spawn({ gone }), [kill({ targetId: 54, timestamp: T - 60000 })]), '');   // older target on that cell
    assert.equal(text(spawn({ gone }), [kill({ timestamp: T - 3600000 })]), '');
});

test('two outposts in the same second, one respawn', () => {
    const two = [...gone, { id: 78, type: 'outpost', x: 192, y: 302 }];
    const other = kill({ playerName: 'B', targetId: 78, targetX: 192, targetY: 302 });
    assert.equal(text(spawn({ gone: two }), [kill(), other]), 'B? / Ellli4253?', 'nearest first');
    assert.equal(text(spawn({ gone: two }), [kill()]), 'Ellli4253?', 'the other one is not (yet) reported');
    assert.equal(text(spawn({ gone: two }), [kill(), { ...other, playerName: 'Ellli4253' }]), 'Ellli4253', 'both by one player');
    assert.equal(text(spawn({ gone: two }), [kill(), other, kill({ playerName: 'C', targetId: 79 })]), '', 'three: no name');
});

test('the spawn of the vanished target may be out of range: another candidate in the margin adds doubt', () => {
    const sectorOf = (x) => (x < 500 ? 1 : 2);
    const elsewhere = kill({ playerName: 'B', targetId: 80, targetX: 250 });
    assert.equal(text(spawn({ gone }), [elsewhere, kill()], { sectorOf }), 'Ellli4253? / B?');
    assert.equal(text(spawn({ gone }), [{ ...elsewhere, targetX: 900 }, kill()], { sectorOf }), 'Ellli4253', 'other sector');
    assert.equal(text(spawn({ gone }), [{ ...elsewhere, timestamp: T - 30000 }, kill()], { sectorOf }), 'Ellli4253', 'too long ago');
});

test('only the same type: a camp spawn after a destroyed outpost gets no name', () => {
    // live 2027-01-01: "New L49 Camp at 193:295 — name?" after an outpost at 186:297
    const outpost = kill({ targetX: 186, targetY: 297 });
    const camp = spawn({ type: 'camp', x: 193, y: 295 });
    assert.equal(text(camp, [outpost]), '');
    assert.equal(text({ ...camp, gone: [{ id: 77, type: 'outpost', x: 186, y: 297 }] }, [outpost]), '', 'not by target either');
    assert.equal(text({ ...camp, type: 'outpost' }, [outpost]), 'Ellli4253?');
    assert.equal(text({ ...camp, type: 'infected' }, [kill({ targetType: 'camp' })]), '');
    assert.equal(text({ ...camp, type: 'infected' }, [kill({ targetType: 'infected' })]), 'Ellli4253?');
    assert.equal(text({ ...camp, type: null }, [kill({ targetType: null })]), '', 'unknown type');
    assert.equal(text(spawn(), [kill({ targetType: undefined })]), '', 'older server without types');
});

test('another type does not take away certainty', () => {
    const both = [...gone, { id: 78, type: 'camp', x: 192, y: 302 }];
    const camp = kill({ playerName: 'B', targetType: 'camp', targetId: 78, targetX: 192, targetY: 302 });
    assert.equal(text(spawn({ gone: both }), [kill(), camp]), 'Ellli4253');
    assert.equal(text(spawn({ gone: both }), [kill()]), 'Ellli4253');
    assert.equal(text(spawn({ type: 'camp', gone: both }), [kill(), camp]), 'B');
});

test('two spawns, one known destruction: only the nearest gets the name, with a question mark', () => {
    // live 2027-01-01 06:44:29: outposts at 192:295 and 186:294, one kill at 193:291
    const k = kill({ targetX: 193, targetY: 291 });
    const near = spawn({ id: 101, x: 192, y: 295 });
    const far = spawn({ id: 102, x: 186, y: 294 });
    const both = (a, b, rows, opts) => [text(a, rows, { ...opts, others: [a, b] }), text(b, rows, { ...opts, others: [a, b] })];
    assert.deepEqual(both(near, far, [k]), ['Ellli4253?', '']);
    assert.deepEqual(both(far, near, [k]), ['', 'Ellli4253?'], 'order does not matter');
    const g = [{ id: 77, type: 'outpost', x: 193, y: 291 }];
    assert.deepEqual(both({ ...near, gone: g }, { ...far, gone: g }, [k]), ['Ellli4253?', ''], 'not certain by target either');
    const B = kill({ playerName: 'B', targetId: 78, targetX: 185, targetY: 292 });
    assert.deepEqual(both(near, far, [k, B]), ['Ellli4253?', 'B?'], 'two destructions: one each');
    assert.deepEqual(both(near, { ...far, type: 'camp' }, [k]), ['Ellli4253?', ''], 'another type does not compete');
    assert.deepEqual(both(near, { ...far, at: T + 60000 }, [k]), ['Ellli4253?', ''], 'a later spawn is no candidate');
    assert.equal(text(near, [k, B], { others: [near] }), 'Ellli4253? / B?', 'one spawn, two destructions: as before');
});

test('the console line says why there is no name', () => {
    const k = kill({ targetX: 199, targetY: 301, timestamp: T - 14200 });
    assert.match(missReason(spawn({ x: 194, y: 304 }), [k]), /199:301 by Ellli4253, spawn seen 14\.2 s after the report time, 5\.8 fields away/);
    assert.match(missReason(spawn(), [kill({ targetType: 'camp' })]), /no destroyed outpost reported/);
    assert.match(missReason(spawn(), [kill({ targetType: undefined })]), /no target type/);
});

test('time and sector: only on the last try, with a question mark', () => {
    const sectorOf = (x) => (x < 500 ? 1 : 2);
    const far = kill({ targetX: 250 });
    assert.equal(text(spawn(), [far], { sectorOf }), '');
    assert.equal(text(spawn(), [far], { sectorOf, last: true }), 'Ellli4253?');
    assert.equal(text(spawn(), [far, kill({ targetX: 260, playerName: 'B' })], { sectorOf, last: true }), 'Ellli4253? / B?');
    assert.equal(text(spawn(), [kill({ targetX: 900 })], { sectorOf, last: true }), '');
    assert.equal(text(spawn(), [far], { last: true }), '');
});

/** Chat pane: every say() re-renders all lines, as the game does. */
function fakeChat({ keepsSpan = true } = {}) {
    const lines = [];
    let spans = [];
    const render = () => {
        spans = lines.flatMap(l => [...l.matchAll(/data-st-repop="(\d+)"/g)].map(m => ({ textContent: '', getAttribute: () => m[1] })));
    };
    return {
        lines,
        say: (html) => { lines.push(html); render(); },
        root: () => ({ querySelectorAll: () => (keepsSpan ? spans : []) }),
        texts: () => spans.map(s => s.textContent),
    };
}
const settle = async () => { for (let i = 0; i < 10; i++) await Promise.resolve(); };

async function run(answers, chat, api = {}, over = {}) {
    mock.timers.enable({ apis: ['setTimeout', 'Date'], now: T });
    const calls = [];
    const names = new RepopNames({
        api: { isConfigured: true, request: async (m, p) => { calls.push(`${m} ${p}`); return answers[Math.min(calls.length, answers.length) - 1]; }, ...api },
        say: chat.say, worldId: () => 477, chatRoot: chat.root,
    });
    names.announce(spawn(over), 'New L51 Outpost');
    for (const s of [8, 12, 25, 45, 60, 60, 60]) { mock.timers.tick(s * 1000); await settle(); }
    mock.timers.reset();
    return { names, calls };
}

test('the line shows at once, the name is filled in later and corrected by a second candidate', async () => {
    const chat = fakeChat();
    const seen = [];
    const say = chat.say;
    const B = kill({ playerName: 'B', targetId: 78 });
    const answers = [[], [kill()], [kill()], [kill(), B]].map(destroyed => ({ destroyed, serverTime: T }));
    // serverTime follows the mocked clock: no offset
    const { names, calls } = await run(answers.map(a => ({ ...a, get serverTime() { seen.push(chat.texts()[0]); return Date.now(); } })), { ...chat, say }, {}, { gone });
    assert.deepEqual(calls, Array(6).fill('GET /api/attacks/alliance?worldId=477&destroyed=1'));
    assert.equal(chat.lines.length, 1);
    assert.ok(seen.includes(' — Ellli4253'), 'certain while there is one candidate');
    assert.deepEqual(chat.texts(), [' — Ellli4253? / B?']);
    chat.say('another message');           // re-render drops the name, fill() brings it back
    assert.deepEqual(chat.texts(), ['']);
    names.fill();
    assert.deepEqual(chat.texts(), [' — Ellli4253? / B?']);
    names.stop();
});

test('a nearer spawn a second later takes the name over', async () => {
    mock.timers.enable({ apis: ['setTimeout', 'Date'], now: T });
    const chat = fakeChat();
    const names = new RepopNames({
        api: { isConfigured: true, request: async () => ({ destroyed: [kill({ targetX: 193, targetY: 291 })], serverTime: Date.now() }) },
        say: chat.say, worldId: () => 477, chatRoot: chat.root,
    });
    names.announce(spawn({ id: 102, x: 186, y: 294 }), 'far');
    mock.timers.tick(1000);
    names.announce(spawn({ id: 101, x: 192, y: 295, at: Date.now() }), 'near');
    for (const s of [7, 1, 12]) { mock.timers.tick(s * 1000); await settle(); }
    names.fill();
    assert.deepEqual(chat.texts().map(t => t.trim()), ['', '— Ellli4253?']);
    names.stop();
    mock.timers.reset();
});

test('no match or an older server: no name, six tries, then quiet', async () => {
    for (const answer of [{ destroyed: [], serverTime: T }, { attacks: [] }, null]) {
        const chat = fakeChat();
        const { calls } = await run([answer], chat);
        assert.equal(calls.length, 6);
        assert.equal(chat.lines.length, 1);
        assert.deepEqual(chat.texts(), ['']);
    }
});

test('the chat drops the span: a second line with the name, escaped', async () => {
    const chat = fakeChat({ keepsSpan: false });
    await run([{ destroyed: [kill({ playerName: '<b>x' })], get serverTime() { return Date.now(); } }], chat);
    assert.deepEqual(chat.lines.slice(1), ['New L51 Outpost — &lt;b&gt;x?']);
});

test('no server: the plain line, no requests', async () => {
    const chat = fakeChat();
    const { calls } = await run([null], chat, { isConfigured: false });
    assert.deepEqual([chat.lines, calls], [['New L51 Outpost'], []]);
});
