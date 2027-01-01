// Product and market pre-check. Runs in the browser; nothing is stored or sent.
// It never returns "allowed": a rule that has not been read from the law gives "unverified".
// Source: Regulation (EU) 833/2014, consolidated 18 Dec 2026 (Annexes XVII and XXI); Regulation (EC) 765/2006, 15 Oct 2026 (Article 1o).
// Re-read both texts after every EU sanctions package.
export const PRODUCTS = ['timber', 'plywood', 'pulp', 'paper', 'aluminium', 'steel'];
export const ORIGINS = ['tr', 'ru', 'by', 'other', 'unknown'];
export const MARKETS = ['eu', 'uk', 'us', 'other'];
export const DOCS = ['origin', 'spec', 'plot', 'harvest', 'mill', 'emissions'];
export const HEADINGS = { pulp: ['4701', '4702', '4703', '4704', '4705', '4706', '4707'], paper: ['4801', '4802', '4803', '4804', '4805', '4806', '4807', '4808', '4809', '4810', '4811', '4818', '4819', '4820', '4821', '4822', '4823'] };
// Headings seen in Annex XXI. 4702, 4809, 4820 and 4821 were not found as entries, so they stay unverified.
const LISTED = new Set(['4701', '4703', '4704', '4705', '4706', '4707', '4801', '4802', '4803', '4804', '4805', '4806', '4807', '4808', '4810', '4811', '4818', '4819', '4822', '4823']);
const FOREST = new Set(['timber', 'plywood', 'pulp', 'paper']);

export function assess({ product, heading, origin, processed, market, docs = [] }) {
  if (!PRODUCTS.includes(product) || !ORIGINS.includes(origin) || !MARKETS.includes(market)) return { status: 'unverified', reasons: ['norule'], missing: [] };
  const forest = FOREST.has(product), need = ['origin', 'spec', ...(forest ? ['plot', 'harvest'] : ['mill']), ...(market === 'eu' && !forest ? ['emissions'] : [])];
  const done = (status, ...reasons) => ({ status, reasons, missing: status === 'restricted' ? [] : need.filter((d) => !docs.includes(d)) });
  if (origin === 'unknown') return done('unverified', 'unknown');
  const risky = origin === 'ru' || origin === 'by';
  if (market !== 'eu') return risky ? done('unverified', market === 'other' ? 'screen' : 'ukus', 'norule') : done('unverified', 'norule');
  if (!risky) return done('conditional', forest ? 'eudr' : product === 'steel' ? 'steelproof' : 'cbam');
  if (product === 'timber' || product === 'plywood') return processed ? done('restricted', 'woodproc') : done('restricted', origin === 'ru' ? 'ruban' : 'byban');
  if (origin === 'by') return done('unverified', 'bycheck');
  if (forest) return processed ? done('restricted', 'woodproc') : LISTED.has(heading) ? done('restricted', 'ruban') : done('unverified', 'code');
  if (product === 'steel') return processed ? done('restricted', 'steelproc') : done('restricted', 'ruban');
  return processed ? done('unverified', 'aluproc') : done('restricted', 'ruban');
}

const form = typeof document === 'undefined' ? null : document.getElementById('fit');
if (form) {
  const c = JSON.parse(form.dataset.c), out = document.getElementById('fit-out'), row = form.heading.closest('label');
  const el = (t, x, kids = []) => { const n = document.createElement(t); if (x) n.textContent = x; n.append(...kids); return n; };
  const link = (t, href, cls) => { const a = el('a', t); a.href = href; a.rel = 'noopener'; if (cls) a.className = cls; return a; };
  const codes = () => { const xs = HEADINGS[form.product.value]; row.hidden = !xs; form.heading.replaceChildren(...(xs ?? []).map((x) => new Option(x, x))); };
  form.product.addEventListener('change', codes); codes();
  form.addEventListener('input', () => { out.hidden = true; });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = { product: form.product.value, heading: row.hidden ? '' : form.heading.value, origin: form.origin.value, processed: form.processed.value === 'yes', market: form.market.value, docs: [...form.querySelectorAll('[name=doc]:checked')].map((i) => i.value) };
    const r = assess(v), pick = (s) => s.selectedOptions[0].textContent;
    const facts = [pick(form.product) + (v.heading ? ` (${v.heading})` : ''), `${c.l.origin}: ${pick(form.origin)}`, `${c.l.processed}: ${pick(form.processed)}`, `${c.l.market}: ${pick(form.market)}`, ...(form.qty.value.trim() ? [`${c.l.qty}: ${form.qty.value.trim()}`] : [])];
    const why = r.reasons.map((k) => c.r[k]), miss = r.missing.map((k) => c.d[k]);
    const text = [c.hi, '', c.title, ...facts, '', `${c.result}: ${c.s[r.status][0]}`, ...(miss.length ? ['', c.miss, ...miss.map((m) => `- ${m}`)] : [])].join('\n');
    const btns = el('div', '', [link(c.ask[r.status], `https://wa.me/${c.wa}?text=${encodeURIComponent(text)}`, 'btn dark'), link(c.mail, `mailto:${c.to}?subject=${encodeURIComponent(c.title)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`, 'btn line2')]); btns.className = 'btns';
    out.className = `fit-out ${r.status}`; out.hidden = false;
    out.replaceChildren(el('h3', c.s[r.status][0]), el('p', c.s[r.status][1]), ...why.map((x) => el('p', x)), ...(miss.length ? [el('h4', c.miss), el('ul', '', miss.map((m) => el('li', m)))] : []), btns, el('p', c.note));
    out.focus();
  });
}
