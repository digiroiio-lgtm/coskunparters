// Runs against a throwaway database: TEST_DATABASE_URL=postgres://... npm test
import test from 'node:test'; import assert from 'node:assert/strict'; import http from 'node:http'; import { execFileSync } from 'node:child_process'; import { randomUUID } from 'node:crypto';
const DB = process.env.TEST_DATABASE_URL;
test('api end to end', { skip: !DB && 'TEST_DATABASE_URL not set' }, async (t) => {
  Object.assign(process.env, { DATABASE_URL: DB, ADMIN_SETUP_TOKEN: 'test-token-0123456789' });
  for (const _ of [1, 2]) execFileSync('node', ['scripts/migrate.mjs'], { env: process.env });
  const { default: handler } = await import('../server/app.mjs'); const { CHECKS } = await import('../server/rules.mjs');
  const srv = http.createServer(handler); await new Promise((r) => srv.listen(0, '127.0.0.1', r)); const base = `http://127.0.0.1:${srv.address().port}/api/`;
  const client = (who) => { let ck = ''; return async (m, p, b, h = {}) => { const r = await fetch(base + p, { method: m, headers: { 'content-type': 'application/json', 'x-cp-admin': '1', 'x-real-ip': who, cookie: ck, ...h }, body: b && JSON.stringify(b) }); const s = r.headers.get('set-cookie'); if (s) ck = s.split(';')[0]; const x = await r.text(); let j; try { j = JSON.parse(x); } catch { j = x; } return { s: r.status, j, h: r.headers }; }; };
  const web = client('web'), adm = client('adm'), mgr = client('mgr'), cmp = client('cmp'), vie = client('vie');
  const rid = randomUUID(), form = { full_name: "Ali O'Neil", company: 'Buyer <b>Ltd</b>', email: 'BUYER@example.com', phone: '+90 1', country: 'Türkiye', destination_country: 'Türkiye', transport: 'sea', incoterm: 'CIF', consent: true, sample: true, lang: 'tr', request_id: rid, source: { utm_source: 'google', evil: 'x' }, items: [{ product: 'sunflower-oil', name: 'Ayçiçek Yağı', quantity: 500, unit: 'MT', requirements: 'FFA' }, { product: 'aluminium', name: 'Alüminyum', quantity: null, unit: 'MT' }], file: { name: 'spec.pdf', data: Buffer.from('%PDF-1.4 test').toString('base64') } };
  let id, sup;
  await t.test('rfq', async () => {
    const r = await web('POST', 'rfq/', form); assert.equal(r.s, 201); assert.match(r.j.number, /^CP-GT-\d{4}-00001$/); assert.equal(r.j.confirmation_sent, false);
    assert.equal((await web('POST', 'rfq/', form)).j.number, r.j.number, 'double submit returns the same number');
    const many = await Promise.all([1, 2, 3, 4].map(() => web('POST', 'rfq/', { ...form, file: null, request_id: randomUUID() }))); assert.equal(new Set(many.map((x) => x.j.number)).size, 4);
    for (const bad of [{ consent: false }, { email: 'x' }, { items: [], notes: '' }, { transport: 'road', incoterm: 'FOB' }]) assert.equal((await web('POST', 'rfq/', { ...form, file: null, request_id: randomUUID(), ...bad }, { 'x-real-ip': 'bad' })).s, 400);
    assert.equal((await web('POST', 'rfq/', { ...form, request_id: randomUUID(), file: { name: 'a.pdf', data: Buffer.from('MZ....').toString('base64') } }, { 'x-real-ip': 'bad' })).j.error, 'file_type');
    let last; for (let i = 0; i < 12; i++) last = await web('POST', 'rfq/', { ...form, file: null, request_id: randomUUID() }, { 'x-real-ip': 'flood' }); assert.equal(last.s, 429);
  });
  await t.test('supplier application', async () => { const r = await web('POST', 'supplier-application/', { company: 'Mill', country: 'Russia', products: 'Oil', full_name: 'A', email: 'a@example.com', phone: '1', consent: true, lang: 'ru' }); assert.match(r.j.number, /^CP-SUP-/); });
  await t.test('short lead form', async () => {
    const f = { full_name: 'Ayşe', contact: '+90 532 000 00 00', product: 'Sos', goal: 'Şirket kurmak', stage: 'Araştırıyorum', timing: 'Hemen', consent: true, lang: 'tr', request_id: randomUUID() }, r = await web('POST', 'lead/', f); assert.match(r.j.number, /^CP-LD-\d{4}-00001$/); assert.equal((await web('POST', 'lead/', f)).j.number, r.j.number);
    for (const bad of [{ contact: 'abc' }, { consent: false }, { product: '' }]) assert.equal((await web('POST', 'lead/', { ...f, request_id: randomUUID(), ...bad })).s, 400);
  });
  await t.test('access control', async () => {
    assert.equal((await adm('GET', 'admin/dashboard')).s, 401); assert.equal((await adm('POST', 'admin/setup', { token: 'wrong', email: 'a@example.com', name: 'A', password: 'long-password-1' })).s, 403);
    const su = await adm('POST', 'admin/setup', { token: 'test-token-0123456789', email: 'admin@example.com', name: 'Admin', password: 'long-password-1' }); assert.equal(su.s, 200); assert.match(su.h.get('set-cookie'), /HttpOnly; SameSite=Strict/);
    assert.equal((await web('POST', 'admin/setup', { token: 'test-token-0123456789', email: 'b@example.com', name: 'B', password: 'long-password-1' })).s, 409);
    for (const [role, c] of [['manager', mgr], ['compliance', cmp], ['viewer', vie]]) { assert.equal((await adm('POST', 'admin/users', { email: role + '@example.com', name: role, role, password: 'long-password-1' })).s, 201); assert.equal((await c('POST', 'admin/login', { email: role + '@example.com', password: 'long-password-1' })).s, 200); }
    assert.equal((await web('POST', 'admin/login', { email: 'admin@example.com', password: 'nope' })).s, 401);
    assert.equal((await adm('POST', 'admin/users', {}, { 'x-cp-admin': '' })).s, 403); assert.equal((await adm('POST', 'admin/users', {}, { origin: 'https://evil.example' })).s, 403);
    assert.equal((await vie('POST', 'admin/suppliers', { legal_name: 'X' })).s, 403); assert.equal((await mgr('GET', 'admin/audit')).s, 403); assert.equal((await mgr('POST', 'admin/users', {})).s, 403);
    assert.equal(JSON.stringify((await adm('GET', 'admin/users')).j).includes('password'), false);
  });
  await t.test('supplier verification', async () => {
    const s = await mgr('POST', 'admin/suppliers', { legal_name: 'Test Oil Plant', status: 'Potential', verification_status: 'Pending' }); assert.equal(s.s, 201); sup = s.j.id;
    assert.equal((await mgr('PATCH', `admin/suppliers/${sup}`, { status: 'Authorized' })).s, 409); assert.equal((await mgr('PATCH', `admin/suppliers/${sup}`, { verification_status: 'Approved' })).s, 403);
    assert.equal((await cmp('PATCH', `admin/suppliers/${sup}`, { verification_status: 'Approved', status: 'Verified' })).s, 200);
    const im = await mgr('POST', 'admin/suppliers/import', { rows: [{ legal_name: 'New One', status: 'Active' }, { legal_name: 'test oil plant' }] }); assert.deepEqual(im.j, { added: 1, skipped: 1 }); assert.equal((await mgr('GET', 'admin/suppliers')).j.find((x) => x.legal_name === 'New One').status, 'Potential');
  });
  await t.test('pipeline is blocked until compliance approves', async () => {
    const list = (await mgr('GET', 'admin/opportunities')).j; assert.equal(list.length >= 10, true); id = list.find((x) => x.product === 'Ayçiçek Yağı').id;
    assert.equal((await mgr('PATCH', `admin/opportunities/${id}`, { supplier_id: sup, unit_price: 900, commission_type: 'percentage', commission_rate: 2, currency: 'EUR', production_country: 'Rusya' })).j.expected_revenue, 9000);
    assert.equal((await mgr('POST', `admin/opportunities/${id}/stage`, { stage: 4 })).s, 200); const b = await mgr('POST', `admin/opportunities/${id}/stage`, { stage: 5 }); assert.equal(b.s, 409); assert.equal(b.j.reasons.length, CHECKS.length + 1); assert.ok(b.j.reasons.includes('check:raw_material_origin'));
    assert.equal((await mgr('POST', `admin/opportunities/${id}/check`, { check_key: CHECKS[0], status: 'Approved', evidence: 'x' })).s, 403); assert.equal((await cmp('POST', `admin/opportunities/${id}/check`, { check_key: CHECKS[0], status: 'Approved' })).j.error, 'evidence_required');
    await mgr('PATCH', `admin/opportunities/${id}`, { declared_origin: 'Türkiye' });
    for (const k of CHECKS) assert.equal((await cmp('POST', `admin/opportunities/${id}/check`, { check_key: k, status: 'Approved', evidence: 'doc 1' })).s, 200);
    assert.deepEqual((await adm('POST', `admin/opportunities/${id}/stage`, { stage: 6 })).j.reasons, ['origin:mismatch'], 'even an admin cannot pass a false origin');
    await mgr('PATCH', `admin/opportunities/${id}`, { declared_origin: 'Rusya' }); assert.equal((await mgr('POST', `admin/opportunities/${id}/stage`, { stage: 6 })).j.reasons.length, CHECKS.length, 'origin change resets approvals');
    for (const k of CHECKS) await cmp('POST', `admin/opportunities/${id}/check`, { check_key: k, status: 'Approved', evidence: 'doc 2' });
    assert.equal((await mgr('POST', `admin/opportunities/${id}/stage`, { stage: 6 })).s, 200); assert.deepEqual((await mgr('POST', `admin/opportunities/${id}/stage`, { stage: 10 })).j.reasons, ['supplier:not_authorized']);
    assert.equal((await cmp('PATCH', `admin/suppliers/${sup}`, { status: 'Authorized', compliance_status: 'Approved', authorization_date: '2026-12-01', authorization_ref: 'A-1' })).s, 200); assert.equal((await mgr('POST', `admin/opportunities/${id}/stage`, { stage: 10 })).s, 200);
    await mgr('PATCH', `admin/opportunities/${id}`, { destination: 'Elsewhere' }); assert.equal((await mgr('POST', `admin/opportunities/${id}/stage`, { stage: 11 })).j.reasons.length, CHECKS.length, 'new destination resets approvals');
  });
  await t.test('dashboard keeps currencies apart', async () => {
    let d = (await adm('GET', 'admin/dashboard')).j; assert.deepEqual(d.trade_volume, { by: { EUR: 450000 }, usd: null, missing: ['EUR'] }); assert.deepEqual(d.realized_commission.by, {});
    await mgr('POST', 'admin/fx', { currency: 'EUR', usd_per_unit: 1.1, source: 'test', rate_date: '2026-12-30' }); d = (await adm('GET', 'admin/dashboard')).j; assert.equal(d.trade_volume.usd, 495000); assert.equal(d.rates.EUR.rate_date, '2026-12-30');
  });
  await t.test('products', async () => {
    assert.equal((await adm('GET', 'admin/products')).j.length, 62); assert.equal((await mgr('PATCH', 'admin/products/plywood', { status: 'sourcing' })).s, 403); assert.deepEqual((await cmp('PATCH', 'admin/products/plywood', { status: 'sourcing' })).j.reasons, ['page_content_incomplete']);
    assert.ok((await cmp('PATCH', 'admin/products/medical-equipment', { status: 'sourcing' })).j.reasons.includes('product_locked')); assert.deepEqual((await cmp('PATCH', 'admin/products/sunflower-meal', { status: 'verified' })).j.reasons, ['authorized_supplier_required']);
    assert.equal((await cmp('PATCH', 'admin/products/sunflower-oil', { status: 'verified', supplier_id: sup, facts: { origin: 'Russia', packaging: ['Flexitank', 'IBC'] } })).s, 200);
  });
  await t.test('files, audit, personal data removal', async () => {
    const r = (await adm('GET', 'admin/rfqs')).j.at(-1); assert.equal(r.email, 'buyer@example.com'); assert.deepEqual(r.source, { utm_source: 'google' }); const f = await vie('GET', `admin/files/${r.files[0].id}`); assert.equal(f.s, 200); assert.match(f.h.get('content-disposition'), /^attachment/); assert.equal((await web('GET', `admin/files/${r.files[0].id}`)).s, 401);
    const l = (await adm('GET', 'admin/leads')).j[0]; assert.ok((await adm('GET', 'admin/opportunities')).j.some((o) => o.id === l.opportunity_id && o.buyer === 'Ayşe')); assert.equal((await mgr('DELETE', `admin/leads/${l.id}`)).s, 403); assert.equal((await adm('DELETE', `admin/leads/${l.id}`)).s, 200); assert.ok(!JSON.stringify((await adm('GET', 'admin/opportunities')).j).includes('Ayşe'));
    assert.ok((await adm('GET', 'admin/audit')).j.some((x) => x.action === 'stage')); assert.equal((await mgr('DELETE', `admin/rfqs/${r.id}`)).s, 403); assert.equal((await adm('DELETE', `admin/rfqs/${r.id}`)).s, 200); assert.equal((await vie('GET', `admin/files/${r.files[0].id}`)).s, 404);
  });
  srv.close();
});
