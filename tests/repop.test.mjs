// Player name behind the spawn line (lib/repop.js, CampTracker). Run: npm test
import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import { matchRepop, RepopNames } from '../lib/repop.js';

const T = 1_798_700_000_000;
const kill = (over) => ({ playerName: 'Ellli4253', targetX: 190, targetY: 300, targetId: 77, timestamp: T - 1000, ...over });
const spawn = (over) => ({ id: 99, x: 191, y: 306, at: T, gone: [], ...over });

test('time match: destroyed seconds before, same tunnel', () => {
    assert.deepEqual(matchRepop(spawn(), [kill()]), { playerName: 'Ellli4253', by: 'tunnel', deltaMs: 1000 });
    assert.equal(matchRepop(spawn(), [kill({ timestamp: T - 11000 })]), null);
    assert.equal(matchRepop(spawn(), [kill({ timestamp: T + 3000 })]), null);
    assert.equal(matchRepop(spawn(), [kill({ timestamp: T - 6000, playerName: 'A' }), kill()]).playerName, 'Ellli4253');
});

test('PC clock 40 s slow: corrected with the server time', () => {
    const s = spawn({ at: T - 40000 });
    assert.equal(matchRepop(s, [kill()]), null);
    assert.equal(matchRepop(s, [kill()], { offset: 40000 }).deltaMs, 1000);
});

test('target match wins over time: the target that vanished here, battle time does not matter', () => {
    const gone = [{ id: 55, x: 188, y: 301 }];
    const rows = [kill(), kill({ playerName: 'Real', targetId: 55, targetX: 188, targetY: 301, timestamp: T + 70000 })];
    assert.deepEqual(matchRepop(spawn({ gone }), rows), { playerName: 'Real', by: 'target', deltaMs: -70000 });
    // same cell, other id = an older target there; no id at all = coordinates
    assert.equal(matchRepop(spawn({ gone }), [kill({ targetId: 54, targetX: 188, targetY: 301, timestamp: T - 60000 })]), null);
    assert.equal(matchRepop(spawn({ gone }), [kill({ targetId: undefined, targetX: 188, targetY: 301, timestamp: T - 60000 })]).by, 'target');
    assert.equal(matchRepop(spawn({ gone }), [kill({ targetId: 55, timestamp: T - 3600000 })]), null);
});

test('sector match: only on the last try and only for one player', () => {
    const sectorOf = (x) => (x < 500 ? 1 : 2);
    const far = kill({ targetX: 250 });
    assert.equal(matchRepop(spawn(), [far], { sectorOf }), null);
    assert.equal(matchRepop(spawn(), [far], { sectorOf, last: true }).by, 'sector');
    assert.equal(matchRepop(spawn(), [far, kill({ targetX: 260, playerName: 'B' })], { sectorOf, last: true }), null);
    assert.equal(matchRepop(spawn(), [kill({ targetX: 900 })], { sectorOf, last: true }), null);
    assert.equal(matchRepop(spawn(), [far], { last: true }), null);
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

async function run(answers, chat, api = {}) {
    mock.timers.enable({ apis: ['setTimeout', 'Date'], now: T });
    const calls = [];
    const names = new RepopNames({
        api: { isConfigured: true, request: async (m, p) => { calls.push(`${m} ${p}`); return answers[Math.min(calls.length, answers.length) - 1]; }, ...api },
        say: chat.say, worldId: () => 477, chatRoot: chat.root,
    });
    names.announce(spawn(), 'New L51 Outpost');
    for (const s of [8, 12, 25, 45, 60, 60, 60]) { mock.timers.tick(s * 1000); await settle(); }
    mock.timers.reset();
    return { names, calls };
}

test('the line shows at once, the name is filled in when the attack is reported', async () => {
    const chat = fakeChat();
    const { names, calls } = await run([{ destroyed: [], serverTime: T + 8000 }, { destroyed: [kill()], serverTime: T + 20000 }], chat);
    assert.deepEqual(calls, Array(2).fill('GET /api/attacks/alliance?worldId=477&destroyed=1'));
    assert.equal(chat.lines.length, 1);
    assert.deepEqual(chat.texts(), [' — Ellli4253']);
    chat.say('another message');           // re-render drops the name, fill() brings it back
    assert.deepEqual(chat.texts(), ['']);
    names.fill();
    assert.deepEqual(chat.texts(), [' — Ellli4253']);
    names.stop();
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
    await run([{ destroyed: [kill({ playerName: '<b>x' })], serverTime: T + 8000 }], chat);
    assert.equal(chat.lines[1], 'New L51 Outpost — &lt;b&gt;x');
});

test('no server: the plain line, no requests', async () => {
    const chat = fakeChat();
    const { calls } = await run([null], chat, { isConfigured: false });
    assert.deepEqual([chat.lines, calls], [['New L51 Outpost'], []]);
});
