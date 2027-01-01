import test from 'node:test'; import assert from 'node:assert/strict';
import { money, blockers, supplierBlockers, productBlockers, sumByCurrency, CHECKS } from '../server/rules.mjs';
test('commission models', () => {
  const o = { quantity: '500', unit: 'MT', unit_price: '900' };
  assert.deepEqual(money({ ...o, commission_type: 'percentage', commission_rate: '2.5', trade_costs: '1250' }), { total_value: 450000, expected_revenue: 11250, net_contribution: 10000 });
  assert.equal(money({ ...o, commission_type: 'per_mt', commission_rate: 7 }).expected_revenue, 3500);
  assert.equal(money({ ...o, unit: 'KG', commission_type: 'per_mt', commission_rate: 7 }).expected_revenue, 3.5);
  assert.equal(money({ ...o, commission_type: 'per_cbm', commission_rate: 7 }).expected_revenue, null);
  assert.equal(money({ ...o, commission_type: 'fixed', commission_fixed: 4000 }).expected_revenue, 4000);
  assert.equal(money({ commission_type: 'retainer', commission_rate: 1500, retainer_months: 6 }).expected_revenue, 9000);
  assert.equal(money({ ...o, commission_type: 'mixed', commission_rate: 1, commission_fixed: 500 }).expected_revenue, 5000);
  assert.equal(money({ ...o, commission_type: 'fixed', commission_fixed: 4000, actual_revenue: 3000, trade_costs: 500 }).net_contribution, 2500);
});
test('compliance gate', () => {
  const ok = Object.fromEntries(CHECKS.map((k) => [k, 'Approved']));
  const d = { buyer: 'B', production_country: 'Rusya', declared_origin: ' rusya ' };
  assert.deepEqual(blockers(4, {}, null), []); assert.equal(blockers(5, {}, null, d).length, 17); assert.deepEqual(blockers(16, {}, null), []);
  assert.deepEqual(blockers(8, ok, { status: 'Verified' }, d), []); assert.deepEqual(blockers(9, ok, { status: 'Verified' }, d), ['supplier:not_authorized']);
  assert.deepEqual(blockers(5, { ...ok, sanctions_screening: 'Restricted' }, { status: 'Active' }, d), ['check:sanctions_screening']);
  const act = { status: 'Active' };
  assert.deepEqual(blockers(5, { ...ok, raw_material_origin: 'Pending' }, act, d), ['check:raw_material_origin'], 'no quotation without raw-material evidence');
  assert.deepEqual(blockers(5, ok, act, { ...d, declared_origin: '' }), ['origin:missing']);
  assert.deepEqual(blockers(12, ok, act, { ...d, declared_origin: 'Türkiye', transit_countries: 'Türkiye' }), ['origin:mismatch'], 'full approval does not override a false origin');
  assert.deepEqual(blockers(5, { ...ok, banking_eligibility: 'Pending' }, act, { ...d, payer: 'C' }), ['check:banking_eligibility', 'payer:third_party']);
  assert.deepEqual(blockers(5, ok, act, { ...d, payer: 'C' }), []);
});
test('supplier and product publication', () => {
  assert.equal(supplierBlockers({ status: 'Authorized', verification_status: 'Approved', compliance_status: 'Approved' })[0], 'written_authorization_missing');
  assert.deepEqual(productBlockers({ status: 'sourcing', locked: true, builtin: true }), ['product_locked']);
  assert.deepEqual(productBlockers({ status: 'sourcing', builtin: false }), ['page_content_incomplete']);
  assert.deepEqual(productBlockers({ status: 'verified', builtin: true }, { status: 'Verified' }), ['authorized_supplier_required']);
});
test('currencies are never added without a rate', () => {
  const rows = [{ currency: 'USD', amount: 100 }, { currency: 'EUR', amount: 100 }];
  assert.deepEqual(sumByCurrency(rows, {}), { by: { USD: 100, EUR: 100 }, usd: null, missing: ['EUR'] });
  assert.equal(sumByCurrency(rows, { EUR: { usd_per_unit: '1.1' } }).usd, 210);
});
