// Forgotten target type tables (lib/camp-types.js), per source.
// Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { REPORT_CAMP_TYPES, MAP_CAMP_TYPES } from '../lib/camp-types.js';

test('report dbn: 10 = infected (verified 2026-12-20), 7 is not a report type', () => {
    assert.equal(REPORT_CAMP_TYPES[10], 'infected');
    assert.equal(REPORT_CAMP_TYPES[7], undefined);
    assert.deepEqual([1, 2, 3, 4].map(n => REPORT_CAMP_TYPES[n]), ['camp', 'camp', 'outpost', 'base']);
});

test('map $CampType: 7 = infected, 2 = camp, 0 = destroyed (not mapped), 10 is not a map type', () => {
    assert.equal(MAP_CAMP_TYPES[7], 'infected');
    assert.equal(MAP_CAMP_TYPES[2], 'camp');
    assert.equal(MAP_CAMP_TYPES[0], undefined);
    assert.equal(MAP_CAMP_TYPES[10], undefined);
});
