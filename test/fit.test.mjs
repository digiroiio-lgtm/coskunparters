import test from 'node:test';
import assert from 'node:assert/strict';
import { assess, PRODUCTS, ORIGINS, MARKETS, DOCS, HEADINGS } from '../src/assets/fit.js';
import { FIT, MARKET_DATA } from '../src/gt/fit-copy.mjs';
const s = (product, origin, market, o = {}) => assess({ product, origin, market, ...o }).status;

test('restricted combinations stay restricted after transit or processing', () => {
  for (const processed of [false, true]) { assert.equal(s('timber', 'ru', 'eu', { processed }), 'restricted'); assert.equal(s('plywood', 'by', 'eu', { processed }), 'restricted'); assert.equal(s('steel', 'ru', 'eu', { processed }), 'restricted'); }
  assert.equal(s('aluminium', 'ru', 'eu', { processed: false }), 'restricted'); assert.equal(s('aluminium', 'ru', 'eu', { processed: true }), 'unverified');
  assert.equal(s('paper', 'ru', 'eu', { heading: '4804' }), 'restricted'); assert.equal(s('paper', 'ru', 'eu', { heading: '4820' }), 'unverified');
});
test('documents and unknown cases', () => {
  assert.deepEqual(assess({ product: 'timber', origin: 'tr', market: 'eu', docs: ['origin', 'plot'] }), { status: 'conditional', reasons: ['eudr'], missing: ['spec', 'harvest'] });
  assert.equal(s('timber', 'unknown', 'eu'), 'unverified'); assert.equal(s('timber', 'ru', 'us'), 'unverified'); assert.equal(s('copper', 'tr', 'eu'), 'unverified');
});
test('no input is ever cleared, and every text exists in three languages', () => {
  for (const product of PRODUCTS) for (const origin of ORIGINS) for (const market of MARKETS) for (const processed of [true, false]) for (const heading of HEADINGS[product] ?? ['']) {
    const r = assess({ product, origin, market, processed, heading, docs: DOCS }); assert.ok(['restricted', 'conditional', 'unverified'].includes(r.status)); assert.ok(r.reasons.length);
    for (const l of ['tr', 'en', 'ru']) for (const k of r.reasons) assert.ok(FIT[l].r[k], `${l}.${k}`);
  }
  for (const [k, [, total, rows]] of Object.entries(MARKET_DATA)) { assert.ok(PRODUCTS.includes(k)); assert.equal(rows.length, 10); rows.forEach((r, i) => i && assert.ok(r[1] <= rows[i - 1][1], k)); assert.ok(rows.reduce((a, r) => a + r[1], 0) < total); }
});
