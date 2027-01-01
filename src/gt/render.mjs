// Global Trading pages. Pure functions: catalogue + copy in, HTML out.
import { categories, products as fileProducts } from './catalog.mjs';
import T, { regionKeys, units, incoterms } from './text.mjs';
import { regions as mapPaths, moscow } from './map.mjs';

export { T };
const CONTENT_DATE = '2026-12-31';

import { FIT, FIT_DATE, SOURCES, MARKET_DATA } from './fit-copy.mjs';
import { PRODUCTS as FITP, ORIGINS, MARKETS, DOCS } from '../assets/fit.js';
for (const l of Object.keys(FIT)) Object.assign(T[l].pages, { fit: FIT[l].page, markets: FIT[l].markets });

export function globalTrading({ langs, cfg, esc, home, mainPath, wa, waNo, waHi, mails, overrides }) {
  // Admin panel state (status, verified facts) wins over the file when a database is connected.
  const products = fileProducts
    .map((p) => { const o = overrides?.get(p.key); return o ? { ...p, status: o.status, featured: o.featured, facts: o.facts ?? {} } : p; })
    // Products written entirely in the admin panel.
    .concat([...(overrides?.values() ?? [])].filter((o) => !o.builtin && o.content && categories.some((c) => c.key === o.categories[0])).map((o) => ({ key: o.key, cats: o.categories.filter((k) => categories.some((c) => c.key === k)), img: categories.find((c) => c.key === o.categories[0]).img, hs: o.hs ?? '-', units, status: o.status, featured: o.featured, restricted: o.restricted, facts: o.facts ?? {}, ...o.content })))
    .filter((p) => p.status === 'sourcing' || p.status === 'verified');
  const base = (L) => `/${L.lang}/` + T[L.lang].slug + '/';
  const inCat = (k) => products.filter((p) => p.cats.includes(k));
  const slugOf = (L, key) => {
    const [t, id] = key.split(':'), G = T[L.lang];
    if (key === 'hub') return '';
    if (t === 'cat') return categories.find((c) => c.key === id)[L.lang].slug + '/';
    if (t === 'p') return products.find((p) => p.key === id)[L.lang].slug + '/';
    if (t === 'g') return `${G.pages.insights[0]}/${G.guides[+id][0]}/`;
    return G.pages[key][0] + '/';
  };
  const url = (L, key) => base(L) + slugOf(L, key);
  const a = (L, key, text, cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${url(L, key)}">${esc(text)}</a>`;
  const img = (n, { w = 1000, h = 750, sizes = '(max-width:40rem) 92vw, 24rem', eager } = {}) => `<img src="/assets/gt/${n}.webp" srcset="/assets/gt/${n}-s.webp ${n === 'hero' ? 800 : 520}w, /assets/gt/${n}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
  const li = (xs) => `<ul class="ticks">${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const head = (h, p = '', extra = '') => `<div class="head"><h2>${esc(h)}</h2>${p ? `<p>${esc(p)}</p>` : ''}${extra}</div>`;

  const catCard = (L, c) => `<li><a class="ccard" href="${url(L, 'cat:' + c.key)}" data-ev="view_industry" data-id="${c.key}">${img(c.img)}<span class="cc-t">${esc(c[L.lang].name)}</span><span class="cc-d">${esc(c[L.lang].blurb)}</span><span class="cc-a">${esc(T[L.lang].indCta)}</span></a></li>`;
  const prodCard = (L, p) => {
    const G = T[L.lang], t = p[L.lang], c = categories.find((x) => x.key === p.cats[0])[L.lang];
    const hay = [t.name, p.hs, p.hs.replace(/\D/g, ''), c.name, ...t.grades, ...t.uses, p.en.name].join(' ').toLocaleLowerCase(L.lang);
    return `<li class="pcard" data-cats="${p.cats.join(' ')}" data-q="${esc(hay)}"${Object.entries(p.facts).filter(([, v]) => v != null).map(([k, v]) => ` data-f-${k.toLowerCase()}="${esc([v].flat().join('|'))}"`).join('')}>${img(p.img)}<div><h3>${a(L, 'p:' + p.key, t.name)}</h3><p class="meta">${esc(c.name)}${p.facts.origin ? ` · ${esc(p.facts.origin)}` : ''}</p><p class="st ${p.status}">${esc(G.status[p.status])}</p><p>${esc(t.grades.join(', '))}</p><div class="acts"><button class="btn dark small" type="button" data-add="${p.key}" data-unit="${p.units[0]}" data-on="${esc(G.added)}">${esc(G.add)}</button>${a(L, 'p:' + p.key, G.details, 'txt')}</div></div></li>`;
  };
  let here = 'hub'; // page being rendered; decides the WhatsApp message
  const waName = (L, key) => { const [t, id] = key.split(':'); return (t === 'p' ? products : t === 'cat' ? categories : []).find((x) => x.key === id)?.[L.lang].name ?? ''; };
  const finalCta = (L) => { const G = T[L.lang]; return `<section class="cta"><div class="wrap"><div><h2>${esc(G.finalH)}</h2></div><div class="btns">${a(L, 'rfq', G.rfq, 'btn gold')}<a class="btn line" ${wa(L, here, waName(L, here))} rel="noopener" data-ev="contact_trade_team">${esc(G.team)}</a></div></div></section>`; };
  const faq = (L, items) => items?.length ? `<section class="sec faq-sec"><div class="wrap split"><div class="sec-h"><h2>${esc(L.ui.faq)}</h2></div><div class="sec-b"><div class="faq">${items.map(([q, x], i) => `<details${i ? '' : ' open'}><summary><h3>${esc(q)}</h3></summary><p>${esc(x)}</p></details>`).join('')}</div></div></div></section>` : '';
  const crumbs = (L, key) => {
    const c = [[L.ui.home, home(L)], ['Global Trading', url(L, 'hub')]];
    const [t, id] = key.split(':'), G = T[L.lang];
    if (key === 'hub') return c;
    if (t === 'p') { const p = products.find((x) => x.key === id); c.push([categories.find((x) => x.key === p.cats[0])[L.lang].name, url(L, 'cat:' + p.cats[0])], [p[L.lang].name, url(L, key)]); }
    else if (t === 'cat') c.push([categories.find((x) => x.key === id)[L.lang].name, url(L, key)]);
    else if (t === 'g') c.push([G.pages.insights[3], url(L, 'insights')], [G.guides[+id][3], url(L, key)]);
    else c.push([G.pages[key][3], url(L, key)]);
    return c;
  };
  const crumbNav = (L, key) => { const c = crumbs(L, key); return `<nav class="crumb" aria-label="Breadcrumb">${c.map(([n, u], i) => i === c.length - 1 ? `<span aria-current="page">${esc(n)}</span>` : `<a href="${u}">${esc(n)}</a><span aria-hidden="true">/</span>`).join('')}</nav>`; };
  const top = (L, key, h1, lead, { image, extra = '' } = {}) => `<section class="page-h gt-h${image ? ' has-img' : ''}"><div class="wrap"><div>${crumbNav(L, key)}<h1>${esc(h1)}</h1><p class="lead">${esc(lead)}</p>${extra}</div>${image ? `<div class="gt-img">${img(image, { sizes: '(max-width:56rem) 100vw, 38rem', eager: true })}</div>` : ''}</div></section>`;

  const tbl = (h, rows) => `<div class="tbl"><table><thead><tr>${h.map((x) => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td data-l="${esc(h[i])}">${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
  const stamp = (L) => `<p class="by">${esc(T[L.lang].updated)}: <time datetime="${FIT_DATE}">${new Date(FIT_DATE + 'T12:00Z').toLocaleDateString(L.locale.replace('_', '-'), { dateStyle: 'long', timeZone: 'UTC' })}</time></p>`;
  const srcLinks = (F, ks) => { const all = Object.keys(SOURCES); return `${esc(F.src)}: ${ks.map((k) => `<a href="${SOURCES[k]}" rel="noopener">${esc(F.sl[all.indexOf(k)])}</a>`).join(', ')}`; };
  const subnav = (L, key) => { const G = T[L.lang], m = G.menu, cur = (k) => (k === key ? ' aria-current="page"' : ''); return `<div class="gt-bar"><div class="wrap"><nav aria-label="Global Trading">${[['hub', 'Global Trading'], ['products', m.products], ['solutions', m.solutions], ['fit', FIT[L.lang].menu], ['insights', m.insights], ['supplier', m.manufacturers]].map(([k, t]) => `<a href="${url(L, k)}"${cur(k)}>${esc(t)}</a>`).join('')}</nav><a class="bk" href="${url(L, 'rfq')}"${cur('rfq')}>${esc(G.basket.open)} <b data-count hidden></b></a></div></div>`; };

  const mega = (L, mobile) => {
    const G = T[L.lang], m = G.menu;
    const cols = [
      [m.industries, categories.map((c) => ['cat:' + c.key, c[L.lang].name])],
      [m.solutions, G.solutions.map((s) => ['solutions', s[1], '#' + s[0]])],
      [m.network, [['products', m.products], ['supplier', m.manufacturers], ['hub', m.regions, '#map'], ['insights', m.insights], ['fit', FIT[L.lang].menu], ['markets', FIT[L.lang].mmenu]]],
      [m.act, [['rfq', G.rfq], ['supplier', G.supplier], ['products', G.find]]],
    ];
    const link = ([k, t, h = '']) => `<a href="${url(L, k)}${h}">${esc(t)}</a>`;
    if (mobile) return `<details class="acc"><summary>Global Trading</summary><a href="${url(L, 'hub')}">${esc(m.overview)}</a>${cols.map(([h, xs]) => `<details class="acc"><summary>${esc(h)}</summary>${xs.map(link).join('')}</details>`).join('')}</details>`;
    return `<details class="drop mega"><summary>Global Trading</summary><div><div class="mg-i"><a class="mg-o" href="${url(L, 'hub')}">${esc(G.eyebrow)}<span>${esc(G.tag)}</span></a>${cols.map(([h, xs]) => `<div><p>${esc(h)}</p>${xs.map(link).join('')}</div>`).join('')}</div></div></details>`;
  };

  const homeBlock = (L) => { const G = T[L.lang]; return `<section class="gt-home">${img('hero', { w: 1600, h: 1000, sizes: '(max-width:56rem) 100vw, 50vw' })}<div><h2>${esc(G.home[0])}</h2><p>${esc(G.home[1])}</p><a class="btn gold" href="${url(L, 'hub')}">${esc(G.home[2])}</a></div></section>`; };

  const map = (L) => {
    const G = T[L.lang];
    return `<section class="sec tint" id="map"><div class="wrap">${head(G.mapH, G.mapP)}<div class="map"><div class="map-v"><svg viewBox="0 0 1000 480" aria-hidden="true"><path class="r-other" d="${mapPaths.other}"/>${regionKeys.map((k) => `<path data-r="${k}" class="${k === 'russia' ? 'r-focus' : 'r-target'}" d="${mapPaths[k]}"/>`).join('')}<circle class="r-off" cx="${moscow[0]}" cy="${moscow[1]}" r="6"/></svg><ul class="legend"><li class="l-off">${esc(G.layers.office)}</li><li class="l-focus">${esc(G.layers.focus)}</li><li class="l-target">${esc(G.layers.target)}</li></ul></div><div class="regions">${regionKeys.map((k, i) => `<details name="region" data-r="${k}"${i ? '' : ' open'}><summary>${esc(G.regions[k][0])}</summary><p>${esc(G.regions[k][1])}</p><a href="${url(L, 'rfq')}?region=${k}">${esc(G.mapCta)}</a></details>`).join('')}</div></div></div></section>`;
  };
  const how = (L) => { const G = T[L.lang]; return `<section class="sec"><div class="wrap">${head(G.howH)}<ol class="how">${G.how.map(([t, x]) => `<li><h3>${esc(t)}</h3><p>${esc(x)}</p></li>`).join('')}</ol></div></section>`; };
  const solCards = (L) => { const G = T[L.lang]; return `<ul class="sols">${G.solutions.map((s) => `<li><a href="${url(L, 'solutions')}#${s[0]}"><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p></a></li>`).join('')}</ul>`; };
  const guideRows = (L, idx) => { const G = T[L.lang]; return `<ul class="index">${idx.map((i) => { const g = G.guides[i]; return `<li><a href="${url(L, 'g:' + i)}"><span class="ix-t">${esc(g[3])}</span><span class="ix-d">${esc(g[2])}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></a></li>`; }).join('')}</ul>`; };
  const searchBox = (L) => { const G = T[L.lang]; return `<form class="gsearch" action="${url(L, 'products')}" method="get" role="search"><label for="gq">${esc(G.searchH)}</label><div><input id="gq" name="q" type="search" placeholder="${esc(G.searchPh)}"><select name="cat" aria-label="${esc(G.cat)}"><option value="">${esc(G.allCats)}</option>${categories.map((c) => `<option value="${c.key}">${esc(c[L.lang].name)}</option>`).join('')}</select><button class="btn dark">${esc(G.search)}</button></div></form>`; };

  const body = {
    hub(L) {
      const G = T[L.lang], feat = products.filter((p) => p.featured);
      return `<section class="gt-hero">${img('hero', { w: 2000, h: 1250, sizes: '100vw', eager: true })}<div class="wrap"><p class="eyebrow">${esc(G.eyebrow)}</p><h1>${G.h1.map(esc).join('<br>')}</h1><p class="lead">${esc(G.lead)}</p><div class="btns">${a(L, 'products', G.explore, 'btn gold')}${a(L, 'rfq', G.rfq, 'btn line')}${a(L, 'supplier', G.supplier, 'txt')}</div></div></section>
<div class="wrap lift">${searchBox(L)}</div>
<section class="sec"><div class="wrap">${head(G.indH)}<ul class="ccards">${categories.map((c) => catCard(L, c)).join('')}</ul></div></section>
<section class="sec tint"><div class="wrap">${head(G.featH, G.featP)}<ul class="pcards">${feat.slice(0, 12).map((p) => prodCard(L, p)).join('')}</ul>${a(L, 'products', G.allP, 'more')}</div></section>
<section class="sec"><div class="wrap split"><div class="sec-h"><h2>${esc(G.solH)}</h2></div><div class="sec-b">${solCards(L)}</div></div></section>
${map(L)}
<section class="sides"><div><h2>${esc(G.buyers[0])}</h2>${li(G.buyers[1])}${a(L, 'products', G.find, 'btn gold')}</div><div><h2>${esc(G.makers[0])}</h2>${li(G.makers[1])}${a(L, 'supplier', G.supplier, 'btn line')}</div></section>
${how(L)}<section class="sec"><div class="wrap split"><div class="sec-h"><h2>${esc(G.insH)}</h2></div><div class="sec-b">${guideRows(L, [0, 1])}</div></div></section>${finalCta(L)}`;
    },
    products(L) {
      const G = T[L.lang];
      // A filter appears only when at least one published product has a verified value for it.
      const filters = Object.entries(G.filters).map(([k, label]) => [k, label, [...new Set(products.flatMap((p) => p.facts[k] == null ? [] : [p.facts[k]].flat().map(String)))]]).filter(([, , v]) => v.length);
      return top(L, 'products', G.pages.products[3], G.pages.products[4]) + `<section class="sec"><div class="wrap"><form id="pf" class="pf" role="search"><label>${esc(G.searchH)}<input name="q" type="search" placeholder="${esc(G.searchPh)}"></label><label>${esc(G.cat)}<select name="cat"><option value="">${esc(G.allCats)}</option>${categories.filter((c) => inCat(c.key).length).map((c) => `<option value="${c.key}">${esc(c[L.lang].name)}</option>`).join('')}</select></label>${filters.map(([k, l, v]) => `<label>${esc(l)}<select name="f-${k.toLowerCase()}"><option value=""></option>${v.map((x) => `<option>${esc(x)}</option>`).join('')}</select></label>`).join('')}</form><p class="cnt" aria-live="polite"><b data-n>${products.length}</b> ${esc(G.count)}</p><ul class="pcards" id="plist">${products.map((p) => prodCard(L, p)).join('')}</ul><div id="pnone" hidden><p>${esc(G.none)}</p>${a(L, 'rfq', G.rfq, 'btn gold')}</div><p class="note">${esc(G.featP)}</p></div></section>${finalCta(L)}`;
    },
    solutions(L) {
      const G = T[L.lang];
      return top(L, 'solutions', G.pages.solutions[3], G.pages.solutions[4]) + G.solutions.map((s, i) => `<section class="sec${i % 2 ? ' tint' : ''}" id="${s[0]}"><div class="wrap split"><div class="sec-h"><h2>${esc(s[1])}</h2></div><div class="sec-b sol"><div class="prose"><p>${esc(s[3])}</p>${i === 5 ? `<p><a href="${mainPath(L, 'consulting')}">${esc(G.marketLink)}</a></p>` : i === 4 ? `<p>${a(L, 'cat:private-label', categories.find((c) => c.key === 'private-label')[L.lang].name)}</p>` : ''}</div><div><h3>${esc(G.first)}</h3>${li(s[4])}</div></div></div></section>`).join('') + how(L) + finalCta(L);
    },
    insights(L) { const G = T[L.lang]; return top(L, 'insights', G.pages.insights[3], G.pages.insights[4]) + `<section class="sec"><div class="wrap">${guideRows(L, G.guides.map((_, i) => i))}<div class="btns">${a(L, 'fit', FIT[L.lang].mk.cta, 'btn dark')}${a(L, 'markets', FIT[L.lang].mk.more, 'btn line2')}</div></div></section>${finalCta(L)}`; },
    fit(L) {
      const F = FIT[L.lang], l = F.l, sel = (n, label, o, ks) => `<label>${esc(label)}<select name="${n}">${ks.map((k) => `<option value="${k}">${esc(o[k])}</option>`).join('')}</select></label>`;
      const data = { l, s: F.s, r: F.r, d: F.d, title: F.title, result: F.result, miss: F.miss, mail: F.mail, ask: F.ask, note: F.note, hi: waHi(L, here), wa: waNo(L), to: mails(L).join(',') };
      return top(L, 'fit', F.page[3], F.page[4], { extra: stamp(L) }) + `<section class="sec tint"><div class="wrap split"><div class="sec-h"><h2>${esc(l.h)}</h2><p>${esc(l.p)}</p></div><div class="sec-b"><form id="fit" class="rfq" data-c="${esc(JSON.stringify(data))}"><div class="g2">${sel('product', l.product, F.p, FITP)}<label hidden>${esc(l.heading)}<select name="heading"></select></label>${sel('origin', l.origin, F.o, ORIGINS)}${sel('processed', l.processed, F.yn, ['no', 'yes'])}${sel('market', l.market, F.m, MARKETS)}<label>${esc(l.qty)}<input name="qty"></label><p class="full note">${esc(F.hint)}</p><fieldset class="full fit-d"><legend>${esc(l.docs)}</legend>${DOCS.map((k) => `<label class="ck"><input type="checkbox" name="doc" value="${k}"> <span>${esc(F.d[k])}</span></label>`).join('')}</fieldset></div><button class="btn gold">${esc(F.go)}</button></form><div id="fit-out" class="fit-out" role="status" tabindex="-1" hidden></div></div></div></section>
<section class="sec"><div class="wrap split"><div class="sec-h"><h2>${esc(F.th)}</h2><p>${esc(F.tp)}</p></div><div class="sec-b">${tbl(F.tc, F.t)}</div></div></section>
<section class="sec"><div class="wrap split"><div class="sec-h"><h2>${esc(F.vh)}</h2><p>${esc(F.vp)}</p></div><div class="sec-b"><div class="defs">${F.v.map(([t, x]) => `<div><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join('')}</div></div></div></section>${faq(L, F.faq)}<section class="sec"><div class="wrap"><p class="note">${srcLinks(F, ['ru', 'by', 'eudr', 'cbam', 'data'])}</p><p>${a(L, 'markets', F.mk.more, 'btn dark')}</p></div></section>${finalCta(L)}`;
    },
    markets(L) {
      const F = FIT[L.lang], m = F.mk, loc = L.locale.replace('_', '-'), name = new Intl.DisplayNames([L.lang], { type: 'region' }), bn = (x) => (x / 1e9).toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 }), pc = (x) => x.toLocaleString(loc, { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 });
      return top(L, 'markets', F.markets[3], F.markets[4], { extra: stamp(L) }) + FITP.map((k, i) => { const [code, total, rows] = MARKET_DATA[k]; return `<section class="sec${i % 2 ? ' tint' : ''}"><div class="wrap split"><div class="sec-h"><h2>${esc(F.p[k])}</h2><p>${esc(m.code)} ${code}. ${esc(m.total)}: ${bn(total)}</p></div><div class="sec-b">${tbl([m.c, m.v, m.s], rows.map(([c, v]) => [name.of(c), bn(v), pc(v / total)]))}</div></div></section>`; }).join('') + `<section class="sec"><div class="wrap"><p class="note">${esc(m.n)}</p><p class="note">${srcLinks(F, ['data'])}</p><p>${a(L, 'fit', m.cta, 'btn dark')}</p></div></section>${finalCta(L)}`;
    },
    rfq(L) {
      const G = T[L.lang], f = G.f, opt = `<span class="opt">(${esc(f.optional)})</span>`;
      const data = { products: products.map((p) => ({ k: p.key, n: p[L.lang].name, u: p.units })), other: G.basket.other, units: G.units, unitKeys: units, inc: incoterms, t: { ...G.basket, ...f }, regions: Object.fromEntries(regionKeys.map((k) => [k, G.regions[k][0]])), hi: waHi(L, here), wa: waNo(L), mail: mails(L).join(','), lang: L.lang, fs: cfg.formspree.langs.includes(L.lang) ? cfg.formspree.url : '', api: cfg.formApi };
      return top(L, 'rfq', G.pages.rfq[3], G.pages.rfq[4]) + `<section class="sec"><div class="wrap"><form id="rfq" class="rfq" novalidate>
<fieldset><legend>${esc(G.basket.h)}</legend><p class="bempty">${esc(G.basket.empty)}</p><ul class="blist"></ul><div class="badd"><select aria-label="${esc(G.basket.add)}">${products.map((p) => `<option value="${p.key}">${esc(p[L.lang].name)}</option>`).join('')}<option value="other">${esc(G.basket.other)}</option></select><button type="button" class="btn dark small">${esc(G.basket.add)}</button></div><label class="ck"><input type="checkbox" name="sample"> ${esc(f.sample)}</label></fieldset>
<fieldset class="g2"><legend>${esc(f.deal)}</legend><label>${esc(f.dest)}<input name="destination_country" autocomplete="off" required></label><label><span>${esc(f.port)} ${opt}</span><input name="destination_port"></label><label>${esc(f.mode)}<select name="transport">${Object.entries(f.modes).reverse().map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('')}</select></label><label>${esc(f.inco)}<select name="incoterm"></select></label><label><span>${esc(f.date)} ${opt}</span><input type="date" name="delivery_date"></label><label><span>${esc(f.pack)} ${opt}</span><input name="packaging"></label><label class="full"><span>${esc(f.notes)} ${opt}</span><textarea name="notes" rows="4"></textarea></label>${cfg.formApi ? `<label class="full"><span>${esc(f.file)} ${opt}</span><input type="file" name="file" accept=".pdf,.jpg,.jpeg,.png,.xlsx,.docx"></label>` : `<p class="full">${esc(f.fileMail)} <a href="mailto:${mails(L)[0]}">${mails(L)[0]}</a></p>`}</fieldset>
<fieldset class="g2"><legend>${esc(f.you)}</legend><label>${esc(f.name)}<input name="full_name" autocomplete="name" required></label><label>${esc(f.company)}<input name="company" autocomplete="organization" required></label><label>${esc(f.email)}<input type="email" name="email" autocomplete="email" required></label><label>${esc(f.phone)}<input name="phone" type="tel" autocomplete="tel" required></label><label>${esc(f.country)}<input name="country" autocomplete="country-name" required></label><label class="hp" aria-hidden="true">Fax<input name="fax" tabindex="-1" autocomplete="off"></label><label class="ck full"><input type="checkbox" name="consent" required> <span>${esc(f.consent)} <a href="${mainPath(L, 'privacy')}">${esc(f.privacy)}</a></span></label></fieldset>
<p class="err" role="alert" hidden></p><button class="btn gold">${esc(f.send)}</button><div class="res" role="status" tabindex="-1" hidden></div></form></div></section><script type="application/json" id="gtd">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
    },
    supplier(L) {
      const G = T[L.lang], f = G.f, s = G.s, opt = `<span class="opt">(${esc(f.optional)})</span>`;
      const data = { t: f, ok: s.ok, hi: waHi(L, here), wa: waNo(L), mail: mails(L).join(','), lang: L.lang, fs: cfg.formspree.langs.includes(L.lang) ? cfg.formspree.url : '', api: cfg.formApi };
      return top(L, 'supplier', G.pages.supplier[3], G.pages.supplier[4], { image: 'warehouse' }) + `<section class="sec tint"><div class="wrap split"><div class="sec-h"><h2>${esc(s.checkH)}</h2></div><div class="sec-b"><div class="defs">${s.check.map(([t, x]) => `<div><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join('')}</div></div></div></section>
<section class="sec"><div class="wrap"><form id="sup" class="rfq" novalidate><fieldset class="g2"><legend>${esc(G.pages.supplier[3])}</legend><label>${esc(f.company)}<input name="company" autocomplete="organization" required></label><label>${esc(f.country)}<input name="country" autocomplete="country-name" required></label><label><span>${esc(s.city)} ${opt}</span><input name="city"></label><label><span>${esc(s.website)} ${opt}</span><input name="website" inputmode="url"></label><label class="full">${esc(s.prods)}<textarea name="products" rows="3" required></textarea></label><label><span>${esc(s.cap)} ${opt}</span><input name="capacity"></label><label><span>${esc(s.certs)} ${opt}</span><input name="certifications"></label><label><span>${esc(s.exp)} ${opt}</span><input name="export_markets"></label><label><span>${esc(s.target)} ${opt}</span><input name="target_markets"></label><label class="ck full"><input type="checkbox" name="private_label"> ${esc(s.pl)}</label><label>${esc(f.name)}<input name="full_name" autocomplete="name" required></label><label>${esc(f.email)}<input type="email" name="email" autocomplete="email" required></label><label>${esc(f.phone)}<input name="phone" type="tel" autocomplete="tel" required></label><label class="hp" aria-hidden="true">Fax<input name="fax" tabindex="-1" autocomplete="off"></label><label class="ck full"><input type="checkbox" name="consent" required> <span>${esc(f.consent)} <a href="${mainPath(L, 'privacy')}">${esc(f.privacy)}</a></span></label></fieldset><p class="err" role="alert" hidden></p><button class="btn gold">${esc(s.send)}</button><div class="res" role="status" tabindex="-1" hidden></div></form></div></section><script type="application/json" id="gtd">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
    },
    cat(L, id) {
      const G = T[L.lang], c = categories.find((x) => x.key === id), t = c[L.lang], ps = inCat(id);
      return top(L, 'cat:' + id, t.name, t.lead, { image: c.img, extra: `<div class="btns">${a(L, 'rfq', G.rfq, 'btn gold')}</div>` }) + `<section class="sec"><div class="wrap">${head(G.prodH)}${ps.length ? `<ul class="pcards">${ps.map((p) => prodCard(L, p)).join('')}</ul>` : `<p class="prose">${esc(G.noProd)}</p>`}</div></section><section class="sec tint"><div class="wrap split"><div class="sec-h"><h2>${esc(G.checkH)}</h2></div><div class="sec-b">${li(t.checks)}</div></div></section>${finalCta(L)}`;
    },
    p(L, id) {
      const G = T[L.lang], p = products.find((x) => x.key === id), t = p[L.lang], d = G.pd, F = p.facts, v = (x, alt = d.tbc) => (x == null || x === '' ? `<span class="tbc">${esc(alt)}</span>` : esc([x].flat().join(', ')));
      const rel = products.filter((x) => x.key !== id && x.cats.some((c) => p.cats.includes(c))).concat(products.filter((x) => x.key !== id && !x.cats.some((c) => p.cats.includes(c)))).slice(0, 3);
      const g = G.guides.findIndex((x) => x[6] === id);
      const rows = [[d.hs, esc(p.hs)], [d.origin, v(F.origin)], [d.pack, v(F.packaging)], [d.moq, v(F.moq)], [d.cap, v(F.capacity)], [d.cert, v(F.certifications)], [d.del, esc(d.delV)], [d.docs, v(F.documents, d.req)], [d.pl, v(F.privateLabel)]];
      return top(L, 'p:' + id, t.name, t.lead, { image: p.img, extra: `<p class="st ${p.status}">${esc(G.status[p.status])}</p><div class="btns"><button class="btn gold" type="button" data-add="${id}" data-unit="${p.units[0]}" data-on="${esc(G.added)}">${esc(G.add)}</button>${a(L, 'rfq', G.rfq, 'btn line')}</div>` }) + `
<section class="sec"><div class="wrap tri"><div><h2>${esc(d.grades)}</h2>${li(t.grades)}</div><div><h2>${esc(d.uses)}</h2>${li(t.uses)}</div><div><h2>${esc(d.spec)}</h2>${li(t.spec)}</div></div></section>
<section class="sec tint"><div class="wrap split"><div class="sec-h"><h2>${esc(d.facts)}</h2><p>${esc(d.factsP)}</p></div><div class="sec-b"><table class="kv"><tbody>${rows.map(([k, x]) => `<tr><th scope="row">${esc(k)}</th><td>${x}</td></tr>`).join('')}</tbody></table>${p.restricted ? `<p class="warn">${esc(d.restr)} ${a(L, 'fit', FIT[L.lang].menu)}</p>` : ''}</div></div></section>
${faq(L, t.faq)}${g >= 0 ? `<section class="sec"><div class="wrap split"><div class="sec-h"><h2>${esc(G.insH)}</h2></div><div class="sec-b">${guideRows(L, [g])}</div></div></section>` : ''}
<section class="sec"><div class="wrap">${head(d.related)}<ul class="pcards">${rel.map((x) => prodCard(L, x)).join('')}</ul><p class="note">${esc(d.img)}</p></div></section>${finalCta(L)}`;
    },
    g(L, id) {
      const G = T[L.lang], g = G.guides[+id], x7 = g[7] ?? {}, date = x7.date ?? CONTENT_DATE, src = x7.src ?? (g[6] ? [] : [G.src]);
      return top(L, 'g:' + id, g[3], g[4], { extra: `<p class="by">${esc(G.by)}. ${esc(G.updated)}: <time datetime="${date}">${new Date(date + 'T12:00Z').toLocaleDateString(L.locale.replace('_', '-'), { dateStyle: 'long', timeZone: 'UTC' })}</time></p>` }) + `<article class="sec"><div class="wrap art">${g[5].map(([h, x]) => `<h2>${esc(h)}</h2><p>${esc(x)}</p>`).join('')}${src.length ? `<p class="note">${esc(G.source)}: ${src.map(([t, u]) => `<a href="${esc(u)}" rel="noopener">${esc(t)}</a>`).join(', ')}</p>` : ''}<p>${g[6] ? a(L, 'p:' + g[6], products.find((p) => p.key === g[6])?.[L.lang].name ?? G.find, 'btn dark') : a(L, 'rfq', G.rfq, 'btn dark')}</p></div></article>${finalCta(L)}`;
    },
  };

  const keys = ['hub', 'products', 'solutions', 'rfq', 'supplier', 'insights', 'fit', 'markets', ...categories.map((c) => 'cat:' + c.key), ...products.map((p) => 'p:' + p.key), ...T.en.guides.map((g, i) => 'g:' + i).filter((_, i) => !T.en.guides[i][6] || products.some((p) => p.key === T.en.guides[i][6]))];
  for (const L of langs) { const seen = new Set(); for (const k of keys) { const u = url(L, k); if (seen.has(u)) throw new Error('two pages share the address ' + u); seen.add(u); } }
  const meta = (L, key) => {
    const [t, id] = key.split(':'), G = T[L.lang];
    if (t === 'cat') { const c = categories.find((x) => x.key === id)[L.lang]; return [`${c.name} | Coskun Partners Global Trading`, `${c.blurb} ${c.checks[0]}. ${G.rfq}.`, inCat(id).length ? '' : 'noindex']; }
    if (t === 'p') { const p = products.find((x) => x.key === id)[L.lang]; const n = `${p.name}: ${G.pd.suffix}`; return [n.length > 48 ? n : `${n} | Coskun Partners`, p.desc]; }
    if (t === 'g') return [`${G.guides[+id][1]} | Coskun`, G.guides[+id][2]];
    const x = key === 'hub' ? G.pages.hub : G.pages[key].slice(1);
    return [`${x[0]} | Coskun Partners`, x[1]];
  };
  const schema = (L, key, abs) => {
    const [t, id] = key.split(':'), G = T[L.lang], u = abs(url(L, key)), org = { '@id': cfg.url + '/#organization' }, [title, desc] = meta(L, key), g = [];
    const list = (xs) => ({ '@type': 'ItemList', itemListElement: xs.map(([n, k], i) => ({ '@type': 'ListItem', position: i + 1, name: n, url: abs(url(L, k)) })) });
    g.push({ '@type': ['cat', 'insights', 'products'].includes(t) ? 'CollectionPage' : 'WebPage', '@id': u + '#webpage', url: u, name: title, description: desc, inLanguage: L.lang, isPartOf: { '@id': cfg.url + '/#website' }, publisher: org, dateModified: CONTENT_DATE });
    g.push({ '@type': 'BreadcrumbList', itemListElement: crumbs(L, key).map(([n, x], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(x) })) });
    if (key === 'hub') g.push(list(categories.map((c) => [c[L.lang].name, 'cat:' + c.key])));
    if (key === 'products') g.push(list(products.map((p) => [p[L.lang].name, 'p:' + p.key])));
    if (t === 'cat' && inCat(id).length) g.push(list(inCat(id).map((p) => [p[L.lang].name, 'p:' + p.key])));
    if (key === 'fit') g.push({ '@type': 'FAQPage', mainEntity: FIT[L.lang].faq.map(([q, x]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: x } })) });
    if (key === 'solutions') G.solutions.forEach((s) => g.push({ '@type': 'Service', name: s[1], description: s[3], url: u + '#' + s[0], provider: org }));
    if (t === 'p') {
      const p = products.find((x) => x.key === id);
      // Product markup is a claim of supply, so it is added only after verification.
      if (p.status === 'verified') g.push({ '@type': 'Product', '@id': u + '#product', name: p[L.lang].name, description: p[L.lang].desc, image: abs(`/assets/gt/${p.img}.webp`), category: categories.find((c) => c.key === p.cats[0])[L.lang].name, ...(p.facts.origin ? { countryOfOrigin: p.facts.origin } : {}) });
      g.push({ '@type': 'FAQPage', mainEntity: p[L.lang].faq.map(([q, x]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: x } })) });
    }
    if (t === 'g') g.push({ '@type': 'Article', headline: G.guides[+id][3], description: desc, inLanguage: L.lang, datePublished: G.guides[+id][7]?.date ?? CONTENT_DATE, dateModified: G.guides[+id][7]?.date ?? CONTENT_DATE, author: org, publisher: org, mainEntityOfPage: u });
    return { '@context': 'https://schema.org', '@graph': g };
  };
  const render = (L, key) => { const [t, id] = key.split(':'); return subnav(L, key) + (id === undefined ? body[t](L) : body[t](L, id)); };
  return { keys, url, meta, schema, waName, render: (L, key) => { here = key; return render(L, key); }, mega, homeBlock, products, T, lastmod: CONTENT_DATE };
}
