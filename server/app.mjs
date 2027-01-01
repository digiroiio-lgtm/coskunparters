import pg from 'pg';
import { randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';
import { STAGES, CHECKS, CHECK_STATUS, LOST, WON_FROM, money, blockers, supplierBlockers, productBlockers, sumByCurrency } from './rules.mjs';

pg.types.setTypeParser(1082, (v) => v); // DATE stays 'YYYY-MM-DD'
let pool;
const db = () => (pool ??= new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 3, idleTimeoutMillis: 10000, connectionTimeoutMillis: 8000 }));
const q = async (sql, args) => (await db().query(sql, args)).rows;
class Http extends Error { constructor(status, error, extra) { super(error); Object.assign(this, { status, body: { error, ...extra } }); } }
const sha = (s) => createHash('sha256').update(s).digest('hex');
const same = (a, b) => { const x = Buffer.from(sha(a)), y = Buffer.from(sha(b)); return timingSafeEqual(x, y); };
const hashPw = (pw, salt = randomBytes(16).toString('hex')) => `${salt}:${scryptSync(pw, salt, 64).toString('hex')}`;
const checkPw = (pw, stored) => { const [salt, h] = stored.split(':'); return timingSafeEqual(scryptSync(pw, salt, 64), Buffer.from(h, 'hex')); };
const DUMMY = hashPw('not-a-real-password');

async function tx(fn) {
  const c = await db().connect();
  try { await c.query('BEGIN'); const r = await fn(async (s, a) => (await c.query(s, a)).rows); await c.query('COMMIT'); return r; } catch (e) { await c.query('ROLLBACK'); throw e; } finally { c.release(); }
}
const ip = (req) => sha((req.headers['x-real-ip'] || req.headers['x-forwarded-for']?.split(',')[0] || req.socket?.remoteAddress || '') + '|' + process.env.DATABASE_URL).slice(0, 32);
async function limit(bucket, max, minutes) {
  await q("DELETE FROM rate_events WHERE at < now() - interval '1 day'");
  await q('INSERT INTO rate_events (bucket) VALUES ($1)', [bucket]);
  if ((await q("SELECT count(*)::int n FROM rate_events WHERE bucket=$1 AND at > now() - make_interval(mins => $2)", [bucket, minutes]))[0].n > max) throw new Http(429, 'too_many_requests');
}
const log = (run, user, action, entity, id, changes) => run('INSERT INTO audit_log (user_id,actor,action,entity,entity_id,changes) VALUES ($1,$2,$3,$4,$5,$6)', [user?.id ?? null, user?.email ?? 'website', action, entity, id == null ? null : String(id), changes ? JSON.stringify(changes) : null]);

// ---------- input ----------
async function readBody(req) {
  try { if (req.body !== undefined) return typeof req.body === 'string' ? JSON.parse(req.body || '{}') : Buffer.isBuffer(req.body) ? JSON.parse(req.body.toString() || '{}') : req.body ?? {}; } catch { throw new Http(400, 'bad_json'); }
  const parts = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > 4.4 * 1024 * 1024) throw new Http(413, 'too_large'); parts.push(c); }
  try { return JSON.parse(Buffer.concat(parts).toString() || '{}'); } catch { throw new Http(400, 'bad_json'); }
}
const str = (v, max = 300) => (typeof v === 'string' && v.trim() ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max) : null);
const email = (v) => { const s = str(v, 200)?.toLowerCase(); return s && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(s) ? s : null; };
const date = (v) => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v)) ? v : null);
const uuid = (v) => (typeof v === 'string' && /^[0-9a-f-]{36}$/i.test(v) ? v : null);
const need = (o, keys) => { const fields = keys.filter((k) => !o[k]); if (fields.length) throw new Http(400, 'invalid', { fields }); };
const UNITS = ['MT', 'KG', 'CBM', 'L', 'CONT', 'PAL', 'PCS'], INCO = ['EXW', 'FCA', 'FOB', 'CFR', 'CIF', 'CPT', 'CIP', 'DAP'], LANGS = ['tr', 'en', 'ru'];
const srcOf = (s) => Object.fromEntries(Object.entries(s && typeof s === 'object' ? s : {}).filter(([k, v]) => /^(utm_(source|medium|campaign|term|content)|landing|referrer)$/.test(k) && typeof v === 'string').map(([k, v]) => [k, v.slice(0, 200)]));
const TYPES = { pdf: ['application/pdf', '25504446'], jpg: ['image/jpeg', 'ffd8ff'], jpeg: ['image/jpeg', 'ffd8ff'], png: ['image/png', '89504e47'], xlsx: ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', '504b0304'], docx: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', '504b0304'] };
function fileOf(f) {
  if (!f) return null;
  const name = str(f.name, 120)?.replace(/[^\p{L}\p{N}._ -]/gu, '_'), t = TYPES[name?.split('.').pop().toLowerCase()];
  if (!t || typeof f.data !== 'string') throw new Http(400, 'file_type');
  const data = Buffer.from(f.data, 'base64');
  if (!data.length || data.length > 3 * 1024 * 1024) throw new Http(413, 'too_large');
  if (!data.subarray(0, 4).toString('hex').startsWith(t[1])) throw new Http(400, 'file_type');
  return { name, mime: t[0], data };
}
const putFile = (run, type, id, f, user) => run('INSERT INTO files (owner_type,owner_id,name,mime,size,data,uploaded_by) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id,name,size', [type, id, f.name, f.mime, f.data.length, f.data, user?.id ?? null]);
async function nextNumber(run, prefix) {
  const y = new Date().getUTCFullYear(), k = `${prefix}-${y}`;
  const [r] = await run('INSERT INTO counters (name,value) VALUES ($1,1) ON CONFLICT (name) DO UPDATE SET value = counters.value + 1 RETURNING value', [k]);
  return `${k}-${String(r.value).padStart(5, '0')}`;
}

// ---------- mail (Resend) ----------
async function mail(to, subject, text, replyTo) {
  if (!process.env.RESEND_API_KEY || !process.env.MAIL_FROM || !to) return 'not_configured';
  try {
    const r = await fetch('https://api.resend.com/emails', { method: 'POST', signal: AbortSignal.timeout(8000), headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'content-type': 'application/json' }, body: JSON.stringify({ from: process.env.MAIL_FROM, to: to.split(','), subject, text, ...(replyTo ? { reply_to: replyTo } : {}) }) });
    return r.ok ? 'sent' : `failed_${r.status}`;
  } catch { return 'failed'; }
}
const ACK = {
  en: (n, a) => [`We received your request ${n}`, `Hello ${a},\n\nYour request is saved with reference ${n}. Our trade team will check supply and compliance and reply to this address.\n\nCoskun Partners Global Trading`],
  ru: (n, a) => [`Мы получили ваш запрос ${n}`, `Здравствуйте, ${a}!\n\nВаш запрос сохранён под номером ${n}. Торговый отдел проверит поставку и соответствие и ответит на этот адрес.\n\nCoskun Partners Global Trading`],
  tr: (n, a) => [`Talebinizi aldık: ${n}`, `Merhaba ${a},\n\nTalebiniz ${n} numarasıyla kaydedildi. Ticaret ekibimiz tedariki ve uygunluğu kontrol edip bu adrese dönecek.\n\nCoskun Partners Global Trading`],
};
async function notify(table, id, number, b, summary) {
  const [s, t] = ACK[b.lang](number, b.full_name);
  const [buyer, team] = await Promise.all([mail(b.email, s, t), mail(process.env.MAIL_TO, `${number} | ${b.company}`, summary, b.email)]);
  await q(`UPDATE ${table} SET mail_buyer=$1, mail_team=$2 WHERE id=$3`, [buyer, team, id]);
  return buyer === 'sent';
}

// ---------- public ----------
async function createRfq(req) {
  const b = await readBody(req);
  if (b.fax) return [201, { number: null }]; // honeypot
  await limit('rfq:' + ip(req), 10, 60);
  const v = { full_name: str(b.full_name, 120), company: str(b.company, 160), email: email(b.email), phone: str(b.phone, 40), country: str(b.country, 80), destination_country: str(b.destination_country, 80), destination_port: str(b.destination_port, 120), transport: ['sea', 'road', 'rail', 'air', 'any'].includes(b.transport) ? b.transport : 'any', incoterm: INCO.includes(b.incoterm) ? b.incoterm : null, delivery_date: date(b.delivery_date), packaging: str(b.packaging, 500), notes: str(b.notes, 4000), sample: b.sample === true, lang: LANGS.includes(b.lang) ? b.lang : 'en' };
  need({ ...v, consent: b.consent === true }, ['full_name', 'company', 'email', 'phone', 'country', 'destination_country', 'consent']);
  if (['FOB', 'CFR', 'CIF'].includes(v.incoterm) && !['sea', 'any'].includes(v.transport)) throw new Http(400, 'invalid', { fields: ['incoterm'] });
  const items = (Array.isArray(b.items) ? b.items : []).slice(0, 30).map((x) => ({ key: str(x?.product, 80), name: str(x?.name, 160), quantity: Number.isFinite(x?.quantity) && x.quantity > 0 && x.quantity < 1e12 ? x.quantity : null, unit: UNITS.includes(x?.unit) ? x.unit : null, requirements: str(x?.requirements, 1000) }));
  if (items.some((x) => !x.name || !x.unit) || (!items.length && !v.notes)) throw new Http(400, 'invalid', { fields: ['items'] });
  const file = fileOf(b.file), rid = uuid(b.request_id);
  const old = rid && (await q('SELECT number, mail_buyer FROM rfqs WHERE request_id=$1', [rid]))[0];
  if (old) return [201, { number: old.number, confirmation_sent: old.mail_buyer === 'sent' }];
  const { id, number } = await tx(async (run) => {
    const number = await nextNumber(run, 'CP-GT'), c = Object.keys(v);
    const [r] = await run(`INSERT INTO rfqs (number,request_id,consent_at,source,page,${c.join(',')}) VALUES ($1,$2,now(),$3,$4,${c.map((_, i) => '$' + (i + 5)).join(',')}) RETURNING id`, [number, rid, JSON.stringify(srcOf(b.source)), str(b.page, 200), ...Object.values(v)]);
    for (const x of items) await run('INSERT INTO rfq_items (rfq_id,product_key,name,quantity,unit,requirements) VALUES ($1,$2,$3,$4,$5,$6)', [r.id, x.key, x.name, x.quantity, x.unit, x.requirements]);
    if (file) await putFile(run, 'rfq', r.id, file);
    // One CRM opportunity per product, so each can move through the pipeline separately.
    for (const x of items.length ? items : [{ name: 'See notes', quantity: null, unit: null }]) {
      const [o] = await run('INSERT INTO opportunities (title,rfq_id,buyer,product,destination,quantity,unit) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id', [`${number} ${x.name}`, r.id, v.company, x.name, v.destination_country, x.quantity, x.unit]);
      for (const k of CHECKS) await run('INSERT INTO compliance_checks (opportunity_id,check_key) VALUES ($1,$2)', [o.id, k]);
    }
    await log(run, null, 'create', 'rfq', r.id, { number, items: items.length });
    return { id: r.id, number };
  });
  const sent = await notify('rfqs', id, number, v, `${number}\n${v.company}, ${v.full_name}\n${v.email}, ${v.phone}\n${v.country} -> ${v.destination_country}\n\n${items.map((x) => `- ${x.name}: ${x.quantity ?? '?'} ${x.unit} ${x.requirements ?? ''}`).join('\n')}\n\n${v.notes ?? ''}`);
  return [201, { number, confirmation_sent: sent }];
}
async function createApplication(req) {
  const b = await readBody(req);
  if (b.fax) return [201, { number: null }];
  await limit('sup:' + ip(req), 5, 60);
  const v = { company: str(b.company, 160), country: str(b.country, 80), city: str(b.city, 120), website: str(b.website, 200), products: str(b.products, 2000), capacity: str(b.capacity, 300), certifications: str(b.certifications, 500), export_markets: str(b.export_markets, 500), target_markets: str(b.target_markets, 500), private_label: b.private_label === true, full_name: str(b.full_name, 120), email: email(b.email), phone: str(b.phone, 40), lang: LANGS.includes(b.lang) ? b.lang : 'en' };
  need({ ...v, consent: b.consent === true }, ['company', 'country', 'products', 'full_name', 'email', 'phone', 'consent']);
  const rid = uuid(b.request_id), old = rid && (await q('SELECT number, mail_buyer FROM supplier_applications WHERE request_id=$1', [rid]))[0];
  if (old) return [201, { number: old.number, confirmation_sent: old.mail_buyer === 'sent' }];
  const { id, number } = await tx(async (run) => {
    const number = await nextNumber(run, 'CP-SUP'), c = Object.keys(v);
    const [r] = await run(`INSERT INTO supplier_applications (number,request_id,consent_at,source,${c.join(',')}) VALUES ($1,$2,now(),$3,${c.map((_, i) => '$' + (i + 4)).join(',')}) RETURNING id`, [number, rid, JSON.stringify(srcOf(b.source)), ...Object.values(v)]);
    await log(run, null, 'create', 'application', r.id, { number }); return { id: r.id, number };
  });
  return [201, { number, confirmation_sent: await notify('supplier_applications', id, number, v, `${number}\n${v.company}, ${v.country}\n${v.full_name}, ${v.email}, ${v.phone}\n\n${v.products}`) }];
}

async function createLead(req) {
  const b = await readBody(req);
  if (b.fax) return [201, { number: null }];
  await limit('lead:' + ip(req), 10, 60);
  const v = { full_name: str(b.full_name, 120), contact: str(b.contact, 200), product: str(b.product, 300), goal: str(b.goal, 120), stage: str(b.stage, 120), timing: str(b.timing, 120), lang: LANGS.includes(b.lang) ? b.lang : 'tr', page: str(b.page, 200) };
  need({ ...v, consent: b.consent === true }, ['full_name', 'contact', 'product', 'consent']);
  const to = email(v.contact); if (!to && v.contact.replace(/\D/g, '').length < 7) throw new Http(400, 'invalid', { fields: ['contact'] });
  const rid = uuid(b.request_id), old = rid && (await q('SELECT number FROM leads WHERE request_id=$1', [rid]))[0];
  if (old) return [201, { number: old.number, confirmation_sent: false }];
  const { id, number } = await tx(async (run) => {
    const number = await nextNumber(run, 'CP-LD'), c = Object.keys(v);
    const [o] = await run('INSERT INTO opportunities (title,buyer,product,notes) VALUES ($1,$2,$3,$4) RETURNING id', [`${number} ${v.goal ?? ''}`.trim(), v.full_name, v.product, [v.stage, v.timing].filter(Boolean).join(' / ')]);
    for (const k of CHECKS) await run('INSERT INTO compliance_checks (opportunity_id,check_key) VALUES ($1,$2)', [o.id, k]);
    const [r] = await run(`INSERT INTO leads (number,request_id,consent_at,source,opportunity_id,${c.join(',')}) VALUES ($1,$2,now(),$3,$4,${c.map((_, i) => '$' + (i + 5)).join(',')}) RETURNING id`, [number, rid, JSON.stringify(srcOf(b.source)), o.id, ...Object.values(v)]);
    await log(run, null, 'create', 'lead', r.id, { number }); return { id: r.id, number };
  });
  const [s, t] = ACK[v.lang](number, v.full_name), [buyer, team] = await Promise.all([to ? mail(to, s, t) : 'no_email', mail(process.env.MAIL_TO, `${number} | ${v.goal ?? ''}`, `${v.full_name}, ${v.contact}\n${v.product}\n${v.goal} / ${v.stage} / ${v.timing}\n${v.page ?? ''}`, to ?? undefined)]);
  await q('UPDATE leads SET mail_team=$1 WHERE id=$2', [team, id]);
  return [201, { number, confirmation_sent: buyer === 'sent' }];
}

// ---------- admin ----------
const cookie = (req) => /(?:^|;\s*)cp_admin=([a-f0-9]{64})/.exec(req.headers.cookie || '')?.[1];
async function auth(req, roles) {
  const t = cookie(req), u = t && (await q('SELECT u.id,u.email,u.name,u.role FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>now() AND u.active', [sha(t)]))[0];
  if (!u) throw new Http(401, 'login_required');
  if (roles && !roles.includes(u.role)) throw new Http(403, 'not_allowed');
  return u;
}
async function login(req, res) {
  const b = await readBody(req), mailAddr = email(b.email) ?? '';
  await limit('login:' + ip(req), 10, 15); await limit('login:' + sha(mailAddr), 10, 15);
  const [u] = await q('SELECT * FROM users WHERE email=$1 AND active', [mailAddr]);
  if (!checkPw(String(b.password ?? ''), u?.password_hash ?? DUMMY) || !u) throw new Http(401, 'wrong_login');
  return session(u, res, req);
}
async function session(u, res, req) {
  const t = randomBytes(32).toString('hex');
  await q("DELETE FROM sessions WHERE expires_at<now()"); await q("INSERT INTO sessions VALUES ($1,$2,now()+interval '12 hours')", [sha(t), u.id]);
  const local = /^(localhost|127\.)/.test(req.headers.host || '');
  res.setHeader('set-cookie', `cp_admin=${t}; Path=/api; HttpOnly; SameSite=Strict; Max-Age=43200${local ? '' : '; Secure'}`);
  await log(q, u, 'login', 'user', u.id); return [200, { user: { id: u.id, name: u.name, email: u.email, role: u.role } }];
}
async function setup(req, res) {
  await limit('setup:' + ip(req), 5, 60);
  const b = await readBody(req), token = process.env.ADMIN_SETUP_TOKEN;
  if (!token || token.length < 16 || !same(String(b.token ?? ''), token)) throw new Http(403, 'not_allowed');
  const v = userInput(b, true);
  const u = await tx(async (run) => {
    await run('LOCK TABLE users IN EXCLUSIVE MODE');
    if ((await run('SELECT 1 FROM users LIMIT 1')).length) throw new Http(409, 'already_set_up');
    return (await run("INSERT INTO users (email,name,role,password_hash) VALUES ($1,$2,'admin',$3) RETURNING *", [v.email, v.name, hashPw(b.password)]))[0];
  });
  return session(u, res, req);
}
function userInput(b, pw) {
  const v = { email: email(b.email), name: str(b.name, 100) }; need(v, ['email', 'name']);
  if (pw && (typeof b.password !== 'string' || b.password.length < 12)) throw new Http(400, 'password_too_short');
  return v;
}

const t = (max) => (v) => str(v, max), num = (v) => { if (v === '' || v == null) return null; const x = Number(v); if (!Number.isFinite(x) || x < 0 || x > 1e14) throw new Http(400, 'invalid_number'); return x; };
const int = (v) => (v === '' || v == null ? null : Number.isInteger(Number(v)) && Number(v) >= 0 ? Number(v) : null), bool = (v) => v === true || v === 'true', one = (xs) => (v) => { if (!xs.includes(v)) throw new Http(400, 'invalid_option'); return v; };
const optOne = (xs) => (v) => (v === '' || v == null ? null : one(xs)(v));
const SUP = { legal_name: t(200), trading_name: t(200), country: t(80), region: t(120), city: t(120), website: t(200), product_portfolio: t(4000), production_capacity: t(300), export_capacity: t(300), certifications: t(1000), moq: t(200), private_label: (v) => (v === '' || v == null ? null : bool(v)), available_markets: t(1000), commercial_contact: t(1000), status: one(['Potential', 'Contacted', 'Under Review', 'Verified', 'Authorized', 'Active', 'Suspended']), verification_status: one(CHECK_STATUS), compliance_status: one(CHECK_STATUS), authorization_date: date, authorization_ref: t(300), internal_notes: t(8000) };
const OPP = { title: t(200), buyer: t(200), supplier_id: int, product: t(200), destination: t(120), production_country: t(80), declared_origin: t(80), transit_countries: t(300), payer: t(200), quantity: num, unit: optOne(UNITS), currency: one(['USD', 'EUR', 'GBP', 'TRY', 'RUB', 'AED', 'CNY']), unit_price: num, commission_type: optOne(['percentage', 'fixed', 'per_mt', 'per_cbm', 'retainer', 'mixed']), commission_rate: num, commission_fixed: num, retainer_months: int, actual_revenue: num, trade_costs: num, manager_id: int, next_action: t(500), follow_up: date, notes: t(8000), lost_reason: t(500) };
const obj = (v) => { if (v == null || v === '') return null; if (typeof v === 'string') { try { v = JSON.parse(v); } catch { throw new Http(400, 'bad_json'); } } if (typeof v !== 'object' || Array.isArray(v)) throw new Http(400, 'bad_json'); return v; };
const FACTS = ['origin', 'manufacturer', 'packaging', 'moq', 'capacity', 'certifications', 'documents', 'privateLabel'];
const facts = (v) => { const o = obj(v) ?? {}, bad = Object.keys(o).filter((k) => !FACTS.includes(k)); if (bad.length) throw new Http(400, 'unknown_fact', { fields: bad }); for (const x of Object.values(o)) if (![x].flat().every((y) => y === null || ['string', 'number'].includes(typeof y))) throw new Http(400, 'invalid'); return o; };
const PRO = { name: t(160), categories: (v) => { const a = Array.isArray(v) ? v : String(v ?? '').split(',').map((x) => x.trim()).filter(Boolean); if (!a.length) throw new Http(400, 'invalid', { fields: ['categories'] }); return a; }, hs: t(40), status: one(['draft', 'sourcing', 'verified', 'archived']), featured: bool, locked: bool, restricted: bool, supplier_id: int, facts, content: obj };
const pick = (spec, b) => Object.fromEntries(Object.keys(spec).filter((k) => k in b).map((k) => [k, spec[k](b[k])]));
const diff = (a, b) => Object.fromEntries(Object.keys(b).filter((k) => JSON.stringify(a[k] ?? null) !== JSON.stringify(b[k] ?? null) && !(a[k] != null && b[k] != null && typeof b[k] === 'number' && Number(a[k]) === b[k])).map((k) => [k, [a[k] ?? null, b[k] ?? null]]));
const COMPLIANCE = ['admin', 'compliance'], WRITE = ['admin', 'manager'];
const cols = (o) => Object.keys(o), dbv = (o) => Object.entries(o).map(([k, v]) => (['facts', 'content'].includes(k) && v ? JSON.stringify(v) : v));
const setSql = (o, start = 1) => cols(o).map((k, i) => `${k}=$${i + start}`).join(',');

async function saveSupplier(user, id, b) {
  const v = pick(SUP, b);
  return tx(async (run) => {
    const cur = id ? (await run('SELECT * FROM suppliers WHERE id=$1 FOR UPDATE', [id]))[0] : {}; if (id && !cur) throw new Http(404, 'not_found');
    const next = { status: 'Potential', verification_status: 'Pending', compliance_status: 'Pending', ...cur, ...v }; need(next, ['legal_name']);
    const d = diff(cur, v), sens = ['verification_status', 'compliance_status', 'authorization_date', 'authorization_ref'].filter((k) => k in d && !(k.endsWith('_status') && !id && v[k] === 'Pending'));
    if (sens.length && !COMPLIANCE.includes(user.role)) throw new Http(403, 'compliance_role_required', { fields: sens });
    const bl = supplierBlockers(next); if (bl.length) throw new Http(409, 'blocked', { reasons: bl });
    const [r] = id ? (cols(v).length ? await run(`UPDATE suppliers SET ${setSql(v, 2)}, updated_at=now() WHERE id=$1 RETURNING *`, [id, ...dbv(v)]) : [cur]) : await run(`INSERT INTO suppliers (${cols(v)}) VALUES (${cols(v).map((_, i) => '$' + (i + 1))}) RETURNING *`, dbv(v));
    if (cols(d).length) await log(run, user, id ? 'update' : 'create', 'supplier', r.id, d); return r;
  });
}
async function saveProduct(user, key, b) {
  const v = pick(PRO, b);
  return tx(async (run) => {
    const cur = key ? (await run('SELECT * FROM products WHERE key=$1 FOR UPDATE', [key]))[0] : {}; if (key && !cur) throw new Http(404, 'not_found');
    const next = { status: 'draft', ...cur, ...v }, d = diff(cur, v);
    if (!key) { need(next, ['name', 'categories']); if (!/^[a-z0-9-]{2,80}$/.test(b.key ?? '')) throw new Http(400, 'invalid', { fields: ['key'] }); }
    if ((('status' in d && ['sourcing', 'verified'].includes(next.status)) || 'locked' in d || 'restricted' in d || ('facts' in d && next.status === 'verified')) && !COMPLIANCE.includes(user.role)) throw new Http(403, 'compliance_role_required');
    const sup = next.supplier_id ? (await run('SELECT status FROM suppliers WHERE id=$1', [next.supplier_id]))[0] : null, bl = productBlockers(next, sup);
    if (bl.length) throw new Http(409, 'blocked', { reasons: bl });
    const [r] = key ? (cols(v).length ? await run(`UPDATE products SET ${setSql(v, 2)}, updated_at=now() WHERE key=$1 RETURNING *`, [key, ...dbv(v)]) : [cur]) : await run(`INSERT INTO products (key,${cols(v)}) VALUES ($1,${cols(v).map((_, i) => '$' + (i + 2))}) RETURNING *`, [b.key, ...dbv(v)]);
    if (cols(d).length) await log(run, user, key ? 'update' : 'create', 'product', r.key, d); return r;
  });
}
const oppOut = (o) => ({ ...o, ...money(o), stage_name: STAGES[o.stage - 1] });
async function saveOpp(user, id, b) {
  const v = pick(OPP, b);
  return tx(async (run) => {
    const cur = id ? (await run('SELECT * FROM opportunities WHERE id=$1 FOR UPDATE', [id]))[0] : {}; if (id && !cur) throw new Http(404, 'not_found');
    need({ ...cur, ...v }, ['title', 'buyer']); const d = diff(cur, v);
    // Changing who supplies or where it goes invalidates earlier approvals.
    const reset = id && ['supplier_id', 'product', 'destination', 'buyer', 'production_country', 'declared_origin', 'transit_countries', 'payer'].filter((k) => k in d);
    const [r] = id ? (cols(v).length ? await run(`UPDATE opportunities SET ${setSql(v, 2)}, updated_at=now() WHERE id=$1 RETURNING *`, [id, ...dbv(v)]) : [cur]) : await run(`INSERT INTO opportunities (${cols(v)}) VALUES (${cols(v).map((_, i) => '$' + (i + 1))}) RETURNING *`, dbv(v));
    if (!id) for (const k of CHECKS) await run('INSERT INTO compliance_checks (opportunity_id,check_key) VALUES ($1,$2)', [r.id, k]);
    if (reset?.length) { const n = await run("UPDATE compliance_checks SET status='Pending', checked_by=NULL, checked_at=NULL WHERE opportunity_id=$1 AND status='Approved' RETURNING check_key", [id]); if (n.length) await log(run, user, 'compliance_reset', 'opportunity', id, { because: reset }); }
    if (cols(d).length) await log(run, user, id ? 'update' : 'create', 'opportunity', r.id, d); return oppOut(r);
  });
}
async function moveOpp(user, id, b) {
  const to = int(b.stage); if (!to || to > 16) throw new Http(400, 'invalid');
  return tx(async (run) => {
    const [o] = await run('SELECT * FROM opportunities WHERE id=$1 FOR UPDATE', [id]); if (!o) throw new Http(404, 'not_found');
    const ch = Object.fromEntries((await run('SELECT check_key,status FROM compliance_checks WHERE opportunity_id=$1', [id])).map((c) => [c.check_key, c.status]));
    const sup = o.supplier_id && (await run('SELECT status FROM suppliers WHERE id=$1', [o.supplier_id]))[0], bl = blockers(to, ch, sup, o);
    if (bl.length) throw new Http(409, 'blocked', { reasons: bl });
    if (to === LOST && !str(b.lost_reason) && !o.lost_reason) throw new Http(400, 'lost_reason_required');
    if (to === 14 && o.actual_revenue == null) throw new Http(400, 'actual_revenue_required');
    const [r] = await run('UPDATE opportunities SET stage=$2, lost_reason=COALESCE($3,lost_reason), updated_at=now() WHERE id=$1 RETURNING *', [id, to, str(b.lost_reason, 500)]);
    await log(run, user, 'stage', 'opportunity', id, { stage: [STAGES[o.stage - 1], STAGES[to - 1]] }); return oppOut(r);
  });
}
async function setCheck(user, id, b) {
  if (!CHECKS.includes(b.check_key)) throw new Http(400, 'invalid'); const st = one(CHECK_STATUS)(b.status), ev = str(b.evidence, 1000), note = str(b.note, 2000);
  if (st === 'Approved' && !ev) throw new Http(400, 'evidence_required');
  return tx(async (run) => {
    const [o] = await run('SELECT status FROM compliance_checks WHERE opportunity_id=$1 AND check_key=$2 FOR UPDATE', [id, b.check_key]); if (!o) throw new Http(404, 'not_found');
    const [r] = await run('UPDATE compliance_checks SET status=$3,evidence=$4,note=$5,checked_by=$6,checked_at=now() WHERE opportunity_id=$1 AND check_key=$2 RETURNING *', [id, b.check_key, st, ev, note, user.id]);
    await log(run, user, 'compliance', 'opportunity', id, { [b.check_key]: [o.status, st] }); return r;
  });
}
const latestRates = async () => Object.fromEntries((await q('SELECT DISTINCT ON (currency) currency, usd_per_unit, source, rate_date FROM fx_rates ORDER BY currency, rate_date DESC')).map((r) => [r.currency, r]));
async function dashboard() {
  const [[c], ops, rates] = await Promise.all([q("SELECT (SELECT count(*) FROM products)::int total_products,(SELECT count(*) FROM products WHERE status IN ('sourcing','verified'))::int active_products,(SELECT count(*) FROM suppliers)::int manufacturers,(SELECT count(*) FROM suppliers WHERE status IN ('Verified','Authorized','Active'))::int verified_suppliers,(SELECT count(*) FROM rfqs)::int rfqs,(SELECT count(*) FROM rfqs WHERE sample)::int samples,(SELECT count(*) FROM supplier_applications)::int applications"), q('SELECT * FROM opportunities'), latestRates()]);
  const o = ops.map(oppOut), won = o.filter((x) => x.stage >= WON_FROM && x.stage < LOST), open = o.filter((x) => x.stage < WON_FROM), amt = (xs, k) => sumByCurrency(xs.map((x) => ({ currency: x.currency, amount: x[k] })), rates);
  return { ...c, qualified: o.filter((x) => x.stage >= 2 && x.stage < LOST).length, quotations_sent: o.filter((x) => x.stage >= 6 && x.stage < LOST).length, open: open.length, won: won.length, active_markets: new Set(o.filter((x) => x.stage < LOST && x.destination).map((x) => x.destination.toLowerCase())).size, trade_volume: amt(won, 'total_value'), expected_commission: amt(o.filter((x) => x.stage < LOST && x.actual_revenue == null), 'expected_revenue'), realized_commission: amt(o.filter((x) => x.stage >= 14 && x.stage < LOST), 'actual_revenue'), rates, follow_ups: o.filter((x) => x.stage < LOST && x.follow_up && x.follow_up <= new Date().toISOString().slice(0, 10)).map((x) => ({ id: x.id, title: x.title, follow_up: x.follow_up, next_action: x.next_action })) };
}

async function admin(req, res, seg, method) {
  const [a, id, sub] = seg;
  if (method !== 'GET') {
    // Same-origin check on top of the SameSite cookie.
    const o = req.headers.origin; if (req.headers['x-cp-admin'] !== '1' || (o && new URL(o).host !== (req.headers['x-forwarded-host'] || req.headers.host))) throw new Http(403, 'bad_origin');
  }
  if (a === 'login' && method === 'POST') return login(req, res);
  if (a === 'setup' && method === 'POST') return setup(req, res);
  const user = await auth(req), body = method === 'GET' ? {} : await readBody(req), role = (rs) => { if (!rs.includes(user.role)) throw new Http(403, 'not_allowed'); }, nid = /^\d+$/.test(id ?? '') ? Number(id) : null;
  if (a === 'logout') { await q('DELETE FROM sessions WHERE token_hash=$1', [sha(cookie(req))]); res.setHeader('set-cookie', 'cp_admin=; Path=/api; HttpOnly; SameSite=Strict; Max-Age=0'); return [200, {}]; }
  if (a === 'me') return [200, { user, stages: STAGES, checks: CHECKS, check_status: CHECK_STATUS, mail: !!(process.env.RESEND_API_KEY && process.env.MAIL_FROM && process.env.MAIL_TO), deploy: !!process.env.DEPLOY_HOOK_URL }];
  if (a === 'password' && method === 'POST') { const [u] = await q('SELECT password_hash FROM users WHERE id=$1', [user.id]); await limit('pw:' + user.id, 5, 15); if (!checkPw(String(body.current ?? ''), u.password_hash)) throw new Http(403, 'wrong_login'); if (typeof body.password !== 'string' || body.password.length < 12) throw new Http(400, 'password_too_short'); await q('UPDATE users SET password_hash=$1 WHERE id=$2', [hashPw(body.password), user.id]); await q('DELETE FROM sessions WHERE user_id=$1 AND token_hash<>$2', [user.id, sha(cookie(req))]); await log(q, user, 'password', 'user', user.id); return [200, {}]; }
  if (a === 'dashboard') return [200, await dashboard()];
  if (a === 'suppliers') { if (method === 'GET') return [200, nid ? (await q('SELECT * FROM suppliers WHERE id=$1', [nid]))[0] : await q('SELECT * FROM suppliers ORDER BY legal_name')]; role(['admin', 'manager', 'compliance']); if (id === 'import') { if (!Array.isArray(body.rows) || body.rows.length > 500) throw new Http(400, 'invalid'); let added = 0, skipped = 0; for (const r of body.rows) { if ((await q('SELECT 1 FROM suppliers WHERE lower(legal_name)=lower($1)', [str(r?.legal_name, 200) ?? ''])).length) { skipped++; continue; } const { status, verification_status, compliance_status, authorization_date, authorization_ref, ...safe } = r; await saveSupplier(user, null, safe); added++; } return [200, { added, skipped }]; } return [method === 'POST' ? 201 : 200, await saveSupplier(user, method === 'POST' ? null : nid ?? 0, body)]; }
  if (a === 'products') { if (method === 'GET') return [200, await q('SELECT * FROM products ORDER BY status DESC, name')]; role(['admin', 'manager', 'compliance']); return [method === 'POST' ? 201 : 200, await saveProduct(user, method === 'POST' ? null : id, body)]; }
  if (a === 'rfqs') { if (!nid) return [200, await q("SELECT r.*, (SELECT json_agg(json_build_object('name',i.name,'quantity',i.quantity,'unit',i.unit,'requirements',i.requirements) ORDER BY i.id) FROM rfq_items i WHERE i.rfq_id=r.id) items, (SELECT json_agg(json_build_object('id',f.id,'name',f.name)) FROM files f WHERE f.owner_type='rfq' AND f.owner_id=r.id) files FROM rfqs r ORDER BY id DESC LIMIT 500")]; if (method === 'DELETE') { role(['admin']); await tx(async (run) => { await run("DELETE FROM files WHERE owner_type='rfq' AND owner_id=$1", [nid]); await run('DELETE FROM rfqs WHERE id=$1', [nid]); await log(run, user, 'delete_personal_data', 'rfq', nid); }); return [200, {}]; } }
  if (a === 'leads') { if (method === 'GET') return [200, await q('SELECT * FROM leads ORDER BY id DESC LIMIT 500')]; if (method === 'DELETE' && nid) { role(['admin']); await tx(async (run) => { const [x] = await run('DELETE FROM leads WHERE id=$1 RETURNING opportunity_id', [nid]); if (!x) throw new Http(404, 'not_found'); if (x.opportunity_id) await run("UPDATE opportunities SET buyer='-' WHERE id=$1", [x.opportunity_id]); await log(run, user, 'delete_personal_data', 'lead', nid); }); return [200, {}]; } }
  if (a === 'applications') { if (method === 'GET') return [200, await q('SELECT * FROM supplier_applications ORDER BY id DESC LIMIT 500')]; if (sub === 'convert') { role(WRITE); const [x] = await q('SELECT * FROM supplier_applications WHERE id=$1', [nid]); if (!x) throw new Http(404, 'not_found'); if (x.supplier_id) throw new Http(409, 'already_converted'); const s = await saveSupplier(user, null, { legal_name: x.company, country: x.country, city: x.city, website: x.website, product_portfolio: x.products, production_capacity: x.capacity, certifications: x.certifications, private_label: x.private_label, available_markets: x.target_markets, commercial_contact: `${x.full_name}, ${x.email}, ${x.phone}`, internal_notes: x.number }); await q('UPDATE supplier_applications SET supplier_id=$1 WHERE id=$2', [s.id, nid]); return [201, s]; } }
  if (a === 'opportunities') {
    if (method === 'GET') { if (!nid) return [200, (await q('SELECT o.*, s.legal_name supplier_name, u.name manager_name, (SELECT count(*)::int FROM compliance_checks c WHERE c.opportunity_id=o.id AND c.status=\'Approved\') approved FROM opportunities o LEFT JOIN suppliers s ON s.id=o.supplier_id LEFT JOIN users u ON u.id=o.manager_id ORDER BY o.updated_at DESC')).map(oppOut)]; const [o] = await q('SELECT * FROM opportunities WHERE id=$1', [nid]); if (!o) throw new Http(404, 'not_found'); return [200, { ...oppOut(o), checks: await q('SELECT c.*, u.name checked_by_name FROM compliance_checks c LEFT JOIN users u ON u.id=c.checked_by WHERE opportunity_id=$1', [nid]), files: await q("SELECT id,name,size,created_at FROM files WHERE owner_type='opportunity' AND owner_id=$1", [nid]), history: await q("SELECT at,actor,action,changes FROM audit_log WHERE entity='opportunity' AND entity_id=$1 ORDER BY id DESC LIMIT 50", [String(nid)]) }]; }
    if (sub === 'stage') { role(['admin', 'manager', 'compliance']); return [200, await moveOpp(user, nid, body)]; }
    if (sub === 'check') { role(COMPLIANCE); return [200, await setCheck(user, nid, body)]; }
    role(WRITE); return [method === 'POST' ? 201 : 200, await saveOpp(user, method === 'POST' ? null : nid ?? 0, body)];
  }
  if (a === 'files') { if (method === 'GET') { const [f] = await q('SELECT * FROM files WHERE id=$1', [nid]); if (!f) throw new Http(404, 'not_found'); await log(q, user, 'download', 'file', f.id, { name: f.name }); return [200, f, 'file']; } role(['admin', 'manager', 'compliance']); const type = one(['opportunity', 'supplier'])(body.owner_type), oid = int(body.owner_id); if (!(await q(`SELECT 1 FROM ${type === 'supplier' ? 'suppliers' : 'opportunities'} WHERE id=$1`, [oid])).length) throw new Http(404, 'not_found'); const f = fileOf(body.file); if (!f) throw new Http(400, 'invalid'); const [r] = await putFile(q, type, oid, f, user); await log(q, user, 'upload', type, oid, { name: f.name }); return [201, r]; }
  if (a === 'fx') { if (method === 'GET') return [200, await q('SELECT * FROM fx_rates ORDER BY rate_date DESC, currency LIMIT 100')]; role(WRITE); const v = { currency: one(['EUR', 'GBP', 'TRY', 'RUB', 'AED', 'CNY'])(body.currency), usd_per_unit: num(body.usd_per_unit), source: str(body.source, 200), rate_date: date(body.rate_date) }; need(v, cols(v)); await q('INSERT INTO fx_rates (currency,usd_per_unit,source,rate_date) VALUES ($1,$2,$3,$4) ON CONFLICT (currency,rate_date) DO UPDATE SET usd_per_unit=$2, source=$3', Object.values(v)); await log(q, user, 'rate', 'fx', v.currency, v); return [201, v]; }
  if (a === 'users') {
    if (method === 'GET') return [200, await q(`SELECT id,name,role${user.role === 'admin' ? ',email,active' : ''} FROM users ORDER BY id`)]; role(['admin']);
    if (method === 'POST') { const v = userInput(body, true), r = one(['admin', 'manager', 'compliance', 'viewer'])(body.role); const [u] = await q('INSERT INTO users (email,name,role,password_hash) VALUES ($1,$2,$3,$4) RETURNING id,email,name,role,active', [v.email, v.name, r, hashPw(body.password)]); await log(q, user, 'create', 'user', u.id, { role: r }); return [201, u]; }
    const v = pick({ role: one(['admin', 'manager', 'compliance', 'viewer']), active: bool }, body); if (nid === user.id) throw new Http(409, 'cannot_change_self'); if (!cols(v).length) throw new Http(400, 'invalid'); const [u] = await q(`UPDATE users SET ${setSql(v, 2)} WHERE id=$1 RETURNING id,email,name,role,active`, [nid, ...Object.values(v)]); if (!u) throw new Http(404, 'not_found'); if (v.active === false) await q('DELETE FROM sessions WHERE user_id=$1', [nid]); await log(q, user, 'update', 'user', nid, v); return [200, u];
  }
  if (a === 'audit') { role(['admin', 'compliance']); return [200, await q('SELECT at,actor,action,entity,entity_id,changes FROM audit_log ORDER BY id DESC LIMIT 300')]; }
  if (a === 'publish' && method === 'POST') { role(COMPLIANCE); if (!process.env.DEPLOY_HOOK_URL) throw new Http(503, 'publish_not_configured'); const r = await fetch(process.env.DEPLOY_HOOK_URL, { method: 'POST', signal: AbortSignal.timeout(8000) }); if (!r.ok) throw new Http(502, 'publish_failed'); await log(q, user, 'publish', 'site'); return [202, {}]; }
  throw new Http(404, 'not_found');
}

export default async function handler(req, res) {
  const url = new URL(req.url, 'http://x'), seg = (url.searchParams.get('p') ?? url.pathname.replace(/^\/api\/?/, '')).split('/').filter(Boolean), method = req.method;
  res.setHeader('cache-control', 'no-store'); res.setHeader('x-robots-tag', 'noindex');
  const send = (s, b) => { res.statusCode = s; res.setHeader('content-type', 'application/json; charset=utf-8'); res.end(JSON.stringify(b ?? null)); };
  try {
    if (seg[0] === 'status') return send(200, { database: !!process.env.DATABASE_URL });
    if (!process.env.DATABASE_URL) return send(503, { error: 'not_configured' });
    let r;
    if (seg[0] === 'rfq' && method === 'POST') r = await createRfq(req);
    else if (seg[0] === 'lead' && method === 'POST') r = await createLead(req);
    else if (seg[0] === 'supplier-application' && method === 'POST') r = await createApplication(req);
    else if (seg[0] === 'admin') r = await admin(req, res, seg.slice(1), method);
    else throw new Http(404, 'not_found');
    if (r[2] === 'file') { const f = r[1]; res.statusCode = 200; res.setHeader('content-type', f.mime); res.setHeader('x-content-type-options', 'nosniff'); res.setHeader('content-disposition', `attachment; filename*=UTF-8''${encodeURIComponent(f.name)}`); return res.end(f.data); }
    send(r[0], r[1]);
  } catch (e) {
    if (e instanceof Http) return send(e.status, e.body);
    if (e.code === '23505') return send(409, { error: 'already_exists' });
    if (e.code === '23503' || e.code?.startsWith?.('22')) return send(400, { error: 'invalid' });
    console.error('api_error', seg[0], seg[1], e.code ?? e.name, e.message); send(500, { error: 'server_error' });
  }
}
