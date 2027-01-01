// Global Trading client: enquiry basket, product filters, map, forms, analytics events.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const lang = document.documentElement.lang;

// Events go to dataLayer only. They reach GA4 when a tag manager is connected; no personal data is included.
window.dataLayer = window.dataLayer || [];
const track = (event, data = {}) => window.dataLayer.push({ event, lang, ...data });

// First-touch source, kept for this visit and sent with a submitted form.
const src = (() => {
  try {
    const old = JSON.parse(sessionStorage.cp_src || 'null'); if (old) return old;
    const q = new URLSearchParams(location.search), s = { landing: location.pathname, referrer: document.referrer.split('?')[0].slice(0, 200) };
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']) if (q.get(k)) s[k] = q.get(k).slice(0, 120);
    sessionStorage.cp_src = JSON.stringify(s); return s;
  } catch { return {}; }
})();

// Basket: [{k: product key, q: quantity, u: unit, s: requirements}]
const load = () => { try { const b = JSON.parse(localStorage.cp_enquiry || '[]'); return Array.isArray(b) ? b : []; } catch { return []; } };
let basket = load();
const save = () => { try { localStorage.cp_enquiry = JSON.stringify(basket); } catch {} paint(); };
function paint() {
  $$('[data-count]').forEach((c) => { c.textContent = basket.length; c.hidden = !basket.length; });
  $$('[data-add]').forEach((b) => { b.dataset.off ??= b.textContent; const on = basket.some((x) => x.k === b.dataset.add); b.textContent = on ? b.dataset.on : b.dataset.off; b.classList.toggle('in', on); b.setAttribute('aria-pressed', on); });
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]');
  if (b) {
    const i = basket.findIndex((x) => x.k === b.dataset.add);
    if (i < 0) { basket.push({ k: b.dataset.add, q: '', u: b.dataset.unit, s: '' }); track('add_to_enquiry', { product: b.dataset.add }); }
    else { basket.splice(i, 1); track('remove_from_enquiry', { product: b.dataset.add }); }
    save();
  }
  const l = e.target.closest('a');
  if (l?.dataset.ev) track(l.dataset.ev, l.dataset.id ? { id: l.dataset.id } : {});
  if (l?.href.startsWith('https://wa.me/')) track('whatsapp_click', { contact: l.dataset.to, topic: l.dataset.topic });
  if (l?.href.startsWith('mailto:')) track('email_click');
});
const pd = $('.gt-h [data-add]'); if (pd) track('view_product', { product: pd.dataset.add });
paint();

// Product search and filters
const pf = $('#pf');
if (pf) {
  const q0 = new URLSearchParams(location.search);
  pf.q.value = q0.get('q') || ''; if (q0.get('cat')) pf.cat.value = q0.get('cat');
  if (pf.cat.selectedIndex < 0) pf.cat.value = '';
  const cards = $$('.pcard', $('#plist')), fs = $$('select[name^="f-"]', pf);
  const run = () => {
    const words = pf.q.value.toLocaleLowerCase(lang).trim().split(/\s+/).filter(Boolean); let n = 0;
    for (const c of cards) {
      const ok = words.every((w) => c.dataset.q.includes(w)) && (!pf.cat.value || c.dataset.cats.split(' ').includes(pf.cat.value)) && fs.every((s) => !s.value || (c.getAttribute('data-' + s.name) || '').split('|').includes(s.value));
      c.hidden = !ok; n += ok;
    }
    $('[data-n]').textContent = n; $('#pnone').hidden = n > 0;
  };
  let t; pf.addEventListener('input', () => { run(); clearTimeout(t); t = setTimeout(() => track(pf.q.value ? 'search_product' : 'filter_product', { category: pf.cat.value, results: +$('[data-n]').textContent }), 900); });
  pf.addEventListener('submit', (e) => e.preventDefault()); run();
}

// Map and region list stay in step
const regions = $$('.regions details');
if (regions.length) {
  const mark = () => { const o = regions.find((d) => d.open)?.dataset.r; $$('.map path[data-r]').forEach((p) => p.classList.toggle('on', p.dataset.r === o)); };
  regions.forEach((d) => d.addEventListener('toggle', mark));
  $$('.map path[data-r]').forEach((p) => p.addEventListener('click', () => regions.forEach((d) => { d.open = d.dataset.r === p.dataset.r; })));
  mark();
}

// Forms
const dataEl = $('#gtd'), D = dataEl && JSON.parse(dataEl.textContent);
const node = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const readFile = (f) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok({ name: f.name, data: r.result.split(',')[1] }); r.onerror = no; r.readAsDataURL(f); });

// Formspree: the office gets one readable email per form. Labels are Turkish because the office reads them.
const refNo = () => `CP-${new Date().toISOString().slice(2, 10).replaceAll('-', '')}-${[...crypto.getRandomValues(new Uint8Array(4))].map((n) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n % 32]).join('')}`;
const FORM = { submit_rfq: 'Teklif talebi', submit_lead: 'Kısa form', supplier_application: 'Tedarikçi başvurusu' };
function mailBody(event, number, v, text) {
  const mail = v.email || (/^\S+@\S+\.\S+$/.test(v.contact || '') ? v.contact : ''), who = v.company || v.full_name || '';
  return {
    _subject: `${FORM[event]} ${number}: ${who}`, _gotcha: v.fax || '', ...(mail ? { email: mail } : {}),
    'Talep no': number, Form: FORM[event], 'Ad soyad': v.full_name || '', ...(v.company ? { Firma: v.company } : {}), ...(v.phone || v.contact ? { İletişim: v.phone || v.contact } : {}),
    Talep: text, Dil: lang, Sayfa: location.href.split('?')[0], Kaynak: Object.entries(src).filter(([, x]) => x).map(([k, x]) => `${k}: ${x}`).join(', '),
  };
}

function wire(form, endpoint, event, collect, asText) {
  const err = $('.err', form), res = $('.res', form), btn = $('button:not([type])', form), id = crypto.randomUUID();
  let started = false; form.addEventListener('input', (e) => { e.target.removeAttribute('aria-invalid'); if (!started) { started = true; if (event === 'submit_rfq') track('start_rfq'); } });
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); err.hidden = true; res.hidden = true;
    const bad = $$('[required]', form).filter((i) => (i.type === 'checkbox' ? !i.checked : !i.value.trim() || !i.checkValidity()));
    $$('[required]', form).forEach((i) => i.setAttribute('aria-invalid', bad.includes(i)));
    const fail = (m) => { err.textContent = m; err.hidden = false; };
    if (bad.length) { fail(D.t.required); bad[0].focus(); return; }
    const body = collect(); if (typeof body === 'string') { fail(body); return; }
    const file = form.file?.files[0]; if (file && file.size > 3 * 1024 * 1024) { fail(D.t.big); return; }
    const label = btn.textContent; btn.disabled = true; btn.textContent = D.t.sending;
    let r = { status: 0 }, j = {};
    try {
      if (D.fs) {
        const number = refNo();
        r = await fetch(D.fs, { method: 'POST', headers: { accept: 'application/json', 'content-type': 'application/json' }, body: JSON.stringify(mailBody(event, number, body, asText(body))) });
        if (r.ok) { r = { status: 201 }; j = { number }; }
      } else if (D.api) {
        if (file) body.file = await readFile(file);
        r = await fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...body, lang, source: src, request_id: id, page: location.pathname }) });
        j = await r.json();
      } else r = { status: 503 };
    } catch {}
    btn.disabled = false; btn.textContent = label; res.replaceChildren(); res.className = 'res'; res.hidden = false;
    if (r.status === 201 && j.number) {
      res.append(D.ok || D.t.ok, node('b', { textContent: j.number }), j.confirmation_sent ? D.t.okMail : D.t.okNoMail);
      track(event, { number_of_items: body.items?.length ?? 0 }); if (body.sample) track('request_sample');
      form.dispatchEvent(new Event('saved')); btn.hidden = true;
    } else {
      // Nothing was stored: say so and offer the same content by WhatsApp or email.
      res.classList.add('bad'); const text = asText(body);
      res.append(node('p', { textContent: r.status === 503 ? D.t.off : j.error === 'invalid' ? D.t.required : D.t.err }), node('div', { className: 'btns' }, node('a', { className: 'btn gold', href: `https://wa.me/${D.wa}?text=${encodeURIComponent(`${D.hi}\n\n${text}`)}`, target: '_blank', rel: 'noopener', textContent: D.t.viaWa }), node('a', { className: 'btn dark', href: `mailto:${D.mail}?subject=${encodeURIComponent('Global Trading')}&body=${encodeURIComponent(text)}`, textContent: D.t.viaMail })));
    }
    res.focus();
  });
}
const values = (form) => Object.fromEntries([...new FormData(form)].filter(([k, v]) => typeof v === 'string' && v.trim() && k !== 'file'));
const labels = (form, v) => Object.entries(v).filter(([k]) => !['consent', 'fax', 'items', 'file', 'sample', 'private_label'].includes(k)).map(([k, x]) => { const l = form.elements[k]?.closest('label'); return `${l ? (l.firstChild.firstChild ?? l.firstChild).textContent.trim() : k}: ${form.elements[k]?.tagName === 'SELECT' ? form.elements[k].selectedOptions[0].textContent : x}`; });

const rfq = $('#rfq');
if (rfq) {
  const list = $('.blist', rfq), name = (k) => (k === 'other' ? D.other : D.products.find((p) => p.k === k)?.n);
  const field = (label, input, cls = '') => node('label', { className: cls }, label, input);
  const draw = () => {
    basket = basket.filter((x) => name(x.k)); $('.bempty', rfq).hidden = basket.length > 0;
    list.replaceChildren(...basket.map((it, i) => {
      const upd = (p) => (e) => { it[p] = e.target.value; try { localStorage.cp_enquiry = JSON.stringify(basket); } catch {} };
      const q = node('input', { type: 'number', min: '0', step: 'any', value: it.q, inputMode: 'decimal' }), u = node('select'), s = node('input', { value: it.s || '' });
      (D.products.find((p) => p.k === it.k)?.u || D.unitKeys).forEach((k) => u.append(new Option(D.units[k], k, false, k === it.u))); it.u = u.value;
      q.oninput = upd('q'); u.onchange = upd('u'); s.oninput = upd('s');
      const rm = node('button', { type: 'button', textContent: D.t.remove }); rm.setAttribute('aria-label', `${D.t.remove}: ${name(it.k)}`);
      rm.onclick = () => { track('remove_from_enquiry', { product: it.k }); basket.splice(i, 1); save(); draw(); };
      return node('li', {}, node('b', { textContent: name(it.k) }), field(D.t.qty, q), field(D.t.unit, u), rm, field(D.t.spec, s, 'sp'));
    }));
  };
  $('.badd button', rfq).onclick = () => { const k = $('.badd select', rfq).value; if (k === 'other' || !basket.some((x) => x.k === k)) { basket.push({ k, q: '', u: D.products.find((p) => p.k === k)?.u[0] || 'MT', s: '' }); track('add_to_enquiry', { product: k }); save(); draw(); } };
  // Sea-only terms are offered only for sea transport.
  const inco = () => { const m = rfq.transport.value, old = rfq.incoterm.value, xs = m === 'sea' || m === 'any' ? [...D.inc.any, ...D.inc.sea] : D.inc.any; rfq.incoterm.replaceChildren(new Option(D.t.incoNone, ''), ...xs.map((x) => new Option(x, x, false, x === old))); };
  rfq.transport.onchange = inco; inco(); draw();
  const reg = new URLSearchParams(location.search).get('region'); if (D.regions[reg]) rfq.notes.value = D.regions[reg] + ': ';
  rfq.delivery_date.min = new Date().toISOString().slice(0, 10);
  wire(rfq, '/api/rfq/', 'submit_rfq', () => {
    const v = values(rfq); if (!basket.length && !v.notes) return D.t.noItem;
    return { ...v, consent: rfq.consent.checked, sample: rfq.sample.checked, items: basket.map((x) => ({ product: x.k, name: name(x.k), quantity: x.q === '' ? null : Number(x.q), unit: x.u, requirements: x.s })) };
  }, (b) => ['Global Trading', ...b.items.map((x) => `- ${x.name}: ${x.quantity ?? '?'} ${D.units[x.unit]}${x.requirements ? ` (${x.requirements})` : ''}`), b.sample ? '+ ' + $('[name=sample]', rfq).parentNode.textContent.trim() : '', ...labels(rfq, b)].filter(Boolean).join('\n'));
  rfq.addEventListener('saved', () => { basket = []; save(); draw(); });
}
const lead = $('#leadq');
if (lead) wire(lead, '/api/lead/', 'submit_lead', () => ({ ...values(lead), consent: lead.consent.checked }), (b) => ['Coskun Partners', ...labels(lead, b)].join('\n'));
const sup = $('#sup');
if (sup) wire(sup, '/api/supplier-application/', 'supplier_application', () => ({ ...values(sup), consent: sup.consent.checked, private_label: sup.private_label.checked }), (b) => ['Global Trading', ...labels(sup, b)].join('\n'));
