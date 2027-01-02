// Static site generator: reads src/content/{tr,en,ru}.mjs and writes plain HTML to dist/.
import { mkdirSync, writeFileSync, cpSync, rmSync, readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import cfg from './site.config.mjs';
import tr from './src/content/tr.mjs';
import en from './src/content/en.mjs';
import ru from './src/content/ru.mjs';
import { mark, markBox, word, wordBox } from './src/logo.mjs';
import fairPages, { fairs as FAIRS, homeCopy } from './src/content/fair-pages.mjs';
import eventPages from './src/content/event-pages.mjs';
import sgrPage from './src/content/sgr.mjs';
import strategyPage from './src/content/strategy.mjs';
import refsPage, { refs as REFS, refUi as RUI } from './src/content/refs.mjs';
import packagesPage from './src/content/packages.mjs';
import services2027 from './src/content/services-2027.mjs';
import deleg, { planner as PLAN } from './src/content/delegation-pages.mjs';
import { pageImage as PIC, ratio as PRATIO, alt as PALT, photoNote } from './src/content/images.mjs';
import teamPages, { people as PEOPLE, ui as TUI } from './src/content/team.mjs';
import { waText, waTopic, waHello, waLangs } from './src/content/wa-messages.mjs';
import siteIndex from './src/content/site-index.mjs';
import faqHub, { hubGroups } from './src/content/faq-hub.mjs';
import guidesS4 from './src/content/guides-sprint4.mjs';
import guidesClose from './src/content/guides-close.mjs';
import guides, { guidesFor } from './src/content/guides.mjs';
import guidesS3 from './src/content/guides-sprint3.mjs';
import guidesS2 from './src/content/guides-sprint2.mjs';
import guides2027 from './src/content/guides-2027.mjs';
import moneyGuides from './src/content/guides-money.mjs';
import exportGuides from './src/content/guides-export.mjs';
import { globalTrading, T as GTT } from './src/gt/render.mjs';
import { publishedState } from './server/catalog-state.mjs';

const langs = [tr, en, ru];
const GF = {}; // eligibility form copy per language
for (const L of langs) { const { form, ...rest } = guides[L.lang], pages = { ...exportGuides[L.lang], ...moneyGuides[L.lang], ...guides2027[L.lang], ...guidesS2[L.lang], ...guidesS3[L.lang], ...guidesS4[L.lang], ...guidesClose[L.lang], ...rest }; GF[L.lang] = form; for (const [k, p] of Object.entries(pages)) if (!p.draft) L.pages[k] = p; Object.assign(L.pages, fairPages[L.lang], eventPages[L.lang], { sgr: sgrPage[L.lang], strategy: strategyPage[L.lang], packages: packagesPage[L.lang], refs: refsPage[L.lang], faq: faqHub[L.lang] }, services2027[L.lang], deleg[L.lang], teamPages[L.lang], { index: siteIndex[L.lang] }); const { faq, ...copy } = homeCopy[L.lang]; Object.assign(L.pages.home, copy); L.pages.home.faq = [...faq, ...L.pages.home.faq]; }
for (const k of Object.keys(PEOPLE)) if (existsSync(`src/assets/img/team-${k}-1000.webp`)) { PIC[k] = `team-${k}`; for (const L of langs) PALT[L.lang][`team-${k}`] = `${PEOPLE[k].name[L.lang]}, Coskun Partners`; }
const EVENTS = ['mosbuild', 'worldfood'];
const FAIR = ['fairs', 'stand', 'interp', 'bizinterp', 'dmc', 'calendar', ...EVENTS];
const DEF = langs.find((L) => L.lang === cfg.defaultLang);
const DELEG = ['heyet', 'visit', 'b2b', 'urge', 'heyetcal'];
const SETUP = ['company', 'permit', 'consulting', 'strategy', 'packages', 'cert', 'sgr', 'znak', 'warehouse', 'invest'];
const SERVICES = [...FAIR, ...DELEG, ...SETUP];
const out = 'dist';
const hash = (f) => createHash('sha1').update(readFileSync(f)).digest('hex').slice(0, 8);
const cssV = hash('src/assets/site.css'), jsV = hash('src/assets/site.js'), gcssV = hash('src/assets/gt.css'), gjsV = hash('src/assets/gt.js'), gaV = hash('src/assets/ga.js');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const path = (L, k) => `/${L.lang}/` + (L.pages[k].slug ? L.pages[k].slug + '/' : '');
const abs = (p) => cfg.url + p;
const rich = (L, s) => esc(s).replace(/\[\[(\w+)\|(.+?)\]\]/g, (_, k, t) => `<a href="${path(L, k)}">${t}</a>`);
const plain = (s) => s.replace(/\[\[\w+\|(.+?)\]\]/g, '$1');
// One WhatsApp button everywhere: the language picks the partner, the page picks the message.
const owner = (L) => cfg.route[L.lang], waNo = (L) => cfg.people[owner(L)].phone[0].slice(1);
const ordered = (L) => Object.entries(cfg.people).sort(([a]) => (a === owner(L) ? -1 : 1)), mails = (L) => ordered(L).map(([, x]) => x.email);
const waHi = (L, k) => waText(L.lang, owner(L), k).split('\n').slice(0, 2).join('\n'); // greeting and sentence, for forms that add their own lines
const wa = (L, k, name) => `href="https://wa.me/${waNo(L)}?text=${encodeURIComponent(waText(L.lang, owner(L), k, name))}" data-to="${owner(L)}" data-topic="${waTopic(k)}"`;
const GT = globalTrading({ langs, cfg, esc, home: (L) => path(L, 'home'), mainPath: path, wa, waNo, waHi, mails, overrides: await publishedState() });
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

const logo = (cls = '') => `<svg class="lg-mark ${cls}" viewBox="${markBox}" aria-hidden="true"><path fill="currentColor" d="${mark}"/></svg>`;
const wordmark = `<svg class="lg-word" viewBox="${wordBox}" aria-hidden="true"><use href="/assets/wordmark.svg#w"/></svg>`;

// Decorative Data Matrix-style pattern: solid left/bottom edge, alternating top/right edge.
function matrix(n = 22) {
  let s = 7, d = '';
  const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const r = rnd();
    const on = x === 0 || y === n - 1 ? true : y === 0 ? x % 2 === 0 : x === n - 1 ? y % 2 === 1 : r > 0.5;
    if (on) d += `M${x} ${y}h1v1h-1z`;
  }
  return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;
}

const table = (L, head, rows, cls = '') => `<div class="tbl ${cls}"><table><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${c}</th>` : `<td data-l="${esc(head[i])}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const steps = (L, items) => `<ol class="steps">${items.map(([t, p]) => `<li><h3>${esc(t)}</h3><p>${rich(L, p)}</p></li>`).join('')}</ol>`;
const defs = (L, items) => `<div class="defs">${items.map(([t, p]) => `<div><h3>${esc(t)}</h3><p>${rich(L, p)}</p></div>`).join('')}</div>`;
const paras = (L, ps) => ps.map((p) => `<p>${rich(L, p)}</p>`).join('');
const block = (h, body, cls = '', intro = '') => `<section class="sec ${cls}"><div class="wrap split"><div class="sec-h"><h2>${esc(h)}</h2>${intro ? `<p>${intro}</p>` : ''}</div><div class="sec-b">${body}</div></div></section>`;

// Priced packages side by side; each button opens WhatsApp with the package name filled in.
const packs = (L, s) => `<section class="sec"><div class="wrap"><div class="head"><h2>${esc(s.h)}</h2><p>${rich(L, s.p)}</p></div><div class="packs">${s.items.map(([t, x, price, time, inc]) => `<article><h3>${esc(t)}</h3><p>${esc(x)}</p><p class="price"><strong>${esc(price)}</strong><span>${esc(time)}</span></p><ul>${inc.map((i) => `<li>${esc(i)}</li>`).join('')}</ul><a class="btn navy" ${wa(L, 'packages', ` ${s.pick} ${t}.`)} rel="noopener">${esc(s.ask)}</a></article>`).join('')}</div></div></section>`;
// Reference work: cards on its own page, a short block on every page an entry lists in `on`, names only on home and About.
const refCards = (L, xs) => `<div class="refs">${xs.map((r) => { const [sector, job, text, when] = r[L.lang]; return `<article><h3>${esc(r.name)}</h3><p class="rs">${esc(sector)}</p><p class="rj">${esc(job)}</p><p>${esc(text)}</p><p class="rw">${when ? `${esc(when)}<br>` : ''}${esc(RUI[L.lang][6])}: <a href="${path(L, r.who)}">${esc(PEOPLE[r.who].name[L.lang])}</a></p></article>`; }).join('')}</div>`;
const refMore = (L) => `<p><a class="more" href="${path(L, 'refs')}">${esc(RUI[L.lang][5])}</a></p>`;
const refBlock = (L, k) => {
  const u = RUI[L.lang], all = k === 'home' || k === 'about', xs = REFS.filter((r) => all || r.on.includes(k)); if (!xs.length) return '';
  if (all) return block(u[3], `<ul class="reflist">${xs.map((r) => `<li><b>${esc(r.name)}</b><span>${esc(r[L.lang][1])}</span></li>`).join('')}</ul>${refMore(L)}`, '', esc(u[4]));
  return block(EVENTS.includes(k) ? u[1] : PEOPLE[k] ? u[2] : u[0], refCards(L, xs) + refMore(L), '', PEOPLE[k] ? '' : esc(u[4]));
};
function section(L, s) {
  const intro = s.type !== 'text' && s.type !== 'znak' && s.p ? rich(L, s.p) : '';
  if (s.type === 'text') return block(s.h, `<div class="prose">${paras(L, s.p)}</div>`);
  if (s.type === 'list') return block(s.h, defs(L, s.items), '', intro);
  if (s.type === 'steps') return block(s.h, steps(L, s.items), 'tint', intro);
  if (s.type === 'table') return block(s.h, table(L, s.head, s.rows.map((r) => r.map(esc))), '', intro);
  if (s.type === 'packs') return packs(L, s);
  if (s.type === 'refs') return `<section class="sec"><div class="wrap"><div class="head"><h2>${esc(s.h)}</h2></div>${refCards(L, REFS)}</div></section>`;
  if (s.type === 'znak') return block(s.h, `<div class="znak"><figure>${matrix()}<figcaption>${esc(s.caption)}</figcaption></figure><div class="prose">${paras(L, s.p)}</div></div>`);
  throw new Error('unknown section type ' + s.type);
}
// Photograph with AVIF and WebP sources. Header images load first; everything else is lazy.
function picture(L, name, sizes, eager) {
  const [w, h] = PRATIO[name] ?? [1600, 1200], set = (x) => [640, 1000, 1600].map((n) => `/assets/img/${name}-${n}.${x} ${n}w`).join(', ');
  return `<picture><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><img src="/assets/img/${name}-1000.webp" srcset="${set('webp')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(PALT[L.lang][name])}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}
const faqBlock = (L, faq) => faq.length ? block(L.ui.faq, `<div class="faq">${faq.map(([q, a], i) => `<details id="q${i + 1}"${i ? '' : ' open'}><summary><h3>${esc(q)}</h3></summary><p>${rich(L, a)}</p></details>`).join('')}</div>`, 'faq-sec') : '';

const serviceRows = (L, keys) => `<ul class="index">${keys.map((k) => { const p = L.pages[k]; return `<li><a href="${path(L, k)}"><span class="ix-t">${esc(p.short)}</span><span class="ix-d">${esc(p.blurb)}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></a></li>`; }).join('')}</ul>`;

const navGroups = (L) => [[L.pages.home.navFair, FAIR], [L.pages.home.navDel, DELEG], [L.pages.home.navSet, SETUP]];
const cta = (L, k) => `<section class="cta"><div class="wrap"><div><h2>${esc(L.ui.ctaH)}</h2><p>${esc(L.ui.ctaP)}</p></div><div class="btns"><a class="btn gold" ${wa(L, k)} rel="noopener">${esc(L.ui.whatsapp)}</a><a class="btn line" href="${path(L, 'contact')}">${esc(L.ui.quote)}</a></div></div></section>`;

function home(L) {
  const p = L.pages.home;
  const pillar = (pic, h, t, ks) => `<div><figure>${picture(L, pic, '(max-width:56rem) 92vw, 26rem')}</figure><h2>${esc(h)}</h2><p>${esc(t)}</p><ul>${ks.map((k) => `<li><a href="${path(L, k)}">${esc(L.pages[k].short)}</a></li>`).join('')}</ul></div>`;
  return `<section class="split-h hero"><div class="sh-t"><div><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p><div class="btns"><a class="btn gold" href="${path(L, 'contact')}">${esc(L.ui.quote)}</a><a class="btn line" ${wa(L, 'home')} rel="noopener">${esc(L.ui.whatsapp)}</a></div>${guideMeta(L, p)}</div></div><figure class="sh-i">${picture(L, PIC.home, '(max-width:56rem) 100vw, 50vw', true)}</figure></section>
<section class="sec"><div class="wrap trio">${pillar('fair', p.fairH, p.fairP, FAIR.filter((k) => !EVENTS.includes(k)))}${pillar('meeting', p.delH, p.delP, DELEG)}${pillar('documents', p.setH, p.setP, SETUP.filter((k) => k !== 'invest'))}</div></section>
<section class="sec tint"><div class="wrap"><div class="head"><h2>${esc(p.phasesH)}</h2><p>${esc(p.phasesP)}</p></div><div class="phases">${p.phases.map(([t, items]) => `<div><h3>${esc(t)}</h3><ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div><a class="more" href="${path(L, 'fairs')}">${esc(p.phasesLink)}</a></div></section>
${p.sections.map((x) => section(L, x)).join('\n')}
${refBlock(L, 'home')}
<section class="sec tint"><div class="wrap"><div class="head"><h2>${esc(p.pathH)}</h2><p>${esc(p.pathP)}</p></div>${table(L, p.pathHead, p.paths.map(([a, b, c, k]) => [esc(a), `<a href="${path(L, k)}">${esc(b)}</a>`, esc(c)]), 'paths')}</div></section>
<section class="sec navy"><div class="wrap two"><div><h2>${esc(p.trH)}</h2>${paras(L, p.trP)}</div><div><h2 class="sm">${esc(p.stepsH)}</h2>${steps(L, p.steps)}</div></div></section>
${faqBlock(L, p.faq)}${GT.homeBlock(L)}${cta(L, 'home')}`;
}

const contactFacts = (L) => { const u = L.ui; return `<dl class="facts">${ordered(L).map(([k, x]) => `<div><dt>${esc(PEOPLE[k].name[L.lang])}, ${esc(u.phoneWa)} (${esc(waLangs[L.lang][k])})</dt><dd><a href="tel:${x.phone[0]}">${x.phone[1]}</a>${k === owner(L) ? `<br><a ${wa(L, 'contact')} rel="noopener">${esc(u.whatsapp)}</a>` : ''}</dd></div>`).join('')}<div><dt>${esc(u.email)}</dt><dd>${Object.entries(PEOPLE).map(([k, x]) => `<a href="${path(L, k)}">${esc(x.name[L.lang])}</a><br><a href="mailto:${x.email}">${x.email}</a>`).join('<br>')}</dd></div><div><dt>${esc(u.office)}</dt><dd>${u.address.map(esc).join('<br>')}<br>${esc(u.postal)}: ${cfg.postalCode}<br><span class="hint">${esc(u.way)}</span><br><a href="${cfg.map}" rel="noopener">${esc(u.map)}</a></dd></div><div><dt>${esc(u.hours)}</dt><dd>${esc(u.hoursText)}<br><span class="hint">${esc(u.hoursNote)}</span></dd></div></dl>`; };

const fsUrl = (L) => (cfg.formspree.langs.includes(L.lang) ? cfg.formspree.url : '');
function contact(L) {
  const f = L.form;
  const fs = fsUrl(L), t = GTT[L.lang].f, web = fs ? ' required data-web' : '';
  return `<section class="sec"><div class="wrap two contact"><div><h2>${esc(f.h)}</h2><form id="lead" data-wa="${waNo(L)}" data-mail="${mails(L).join(',')}" data-intro="${esc(`${waHello(L.lang, owner(L))}\n${f.intro}`)}" data-required="${esc(f.required)}"${fs ? ` data-fs="${fs}" data-required-web="${esc(t.required)}" data-sending="${esc(t.sending)}" data-fail="${esc(f.fail)}"` : ''} novalidate>
<label>${esc(f.name)}<input name="name" autocomplete="name" required data-l="${esc(f.name)}"></label>
<label>${esc(f.company)}<input name="company" autocomplete="organization" data-l="${esc(f.company)}"></label>
<label>${esc(f.contact)}<input name="contact" data-l="${esc(f.contact)}"${web}></label>
<label>${esc(f.topic)}<select name="topic" data-l="${esc(f.topic)}">${f.topics.map((t) => `<option>${esc(t)}</option>`).join('')}</select></label>
<label class="full">${esc(f.message)}<textarea name="message" rows="5" required data-l="${esc(f.message)}"></textarea></label>
${fs ? `<label class="hp" aria-hidden="true">Fax<input name="fax" tabindex="-1" autocomplete="off"></label><label class="ck full"><input type="checkbox" name="consent" required data-web> <span>${esc(t.consent)} <a href="${path(L, 'privacy')}">${esc(t.privacy)}</a></span></label>` : ''}<p class="err full" role="alert" hidden></p>
<div class="btns full">${fs ? `<button class="btn gold" name="via" value="web">${esc(f.send)}</button><button class="btn dark" name="via" value="wa">${esc(f.wa)}</button><button class="btn dark" name="via" value="mail" hidden>${esc(f.mail)}</button>` : `<button class="btn gold" name="via" value="wa">${esc(f.wa)}</button><button class="btn dark" name="via" value="mail">${esc(f.mail)}</button>`}</div>${fs ? `<div class="res full" role="status" tabindex="-1" hidden>${esc(f.ok)}</div>` : ''}
<p class="note full">${esc(f.note)}</p></form></div><div>${contactFacts(L)}</div></div></section>`;
}

// Five-question form. Sent to Formspree (site.config.mjs); without it the form offers WhatsApp and email.
function leadForm(L, k) {
  const g = GF[L.lang], f = GTT[L.lang].f, sel = (n, label, xs) => `<label>${esc(label)}<select name="${n}">${xs.map((x) => `<option>${esc(x)}</option>`).join('')}</select></label>`;
  const data = { t: { ...f, okNoMail: g.reply }, ok: g.ok, hi: waHi(L, k), wa: waNo(L), mail: mails(L).join(','), lang: L.lang, fs: fsUrl(L), api: cfg.formApi };
  return `<section class="sec tint" id="form"><div class="wrap split"><div class="sec-h"><h2>${esc(g.h)}</h2><p>${esc(g.p)}</p></div><div class="sec-b"><form id="leadq" class="rfq" novalidate><div class="g2"><label>${esc(g.product)}<input name="product" required></label>${sel('goal', g.goal, g.goals)}${sel('stage', g.stage, g.stages)}${sel('timing', g.when, g.whens)}<label>${esc(f.name)}<input name="full_name" autocomplete="name" required></label><label>${esc(L.form.contact)}<input name="contact" required></label><label class="hp" aria-hidden="true">Fax<input name="fax" tabindex="-1" autocomplete="off"></label><label class="ck full"><input type="checkbox" name="consent" required> <span>${esc(f.consent)} <a href="${path(L, 'privacy')}">${esc(f.privacy)}</a></span></label></div><p class="err" role="alert" hidden></p><button class="btn gold">${esc(g.send)}</button><div class="res" role="status" tabindex="-1" hidden></div></form></div></div></section><script type="application/json" id="gtd">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}
// Delegation planner: builds a sample plan in the browser (site.js). Nothing is stored or sent automatically.
function plannerForm(L) {
  const g = PLAN[L.lang], sel = (n, label, xs) => `<label>${esc(label)}<select name="${n}">${xs.map((x) => `<option>${esc(x)}</option>`).join('')}</select></label>`;
  const data = { ...g, services: { ...g.services }, hi: waHi(L, 'heyet'), waNo: waNo(L), to: mails(L).join(',') };
  return `<section class="sec tint" id="plan-sec"><div class="wrap split"><div class="sec-h"><h2>${esc(g.h)}</h2><p>${esc(g.p)}</p></div><div class="sec-b"><form id="plan" class="rfq" data-c="${esc(JSON.stringify(data))}"><div class="g2">${sel('org', g.org, g.orgs)}<label>${esc(g.sector)}<input name="sector"></label>${sel('size', g.size, g.sizes)}${sel('support', g.support, g.supports)}<label>${esc(g.when)}<input name="when"></label><fieldset class="full"><legend>${esc(g.need)}</legend>${g.services.map(([t], i) => `<label class="ck"><input type="checkbox" name="s" value="${i}"> <span>${esc(t)}</span></label>`).join('')}</fieldset></div><p class="err" role="alert" hidden></p><button class="btn gold">${esc(g.make)}</button></form><div id="plan-out" class="plan-out" tabindex="-1" hidden></div></div></div></section>`;
}
const hasForm = (L, k) => k === 'company' || k === 'sgr' || !!L.pages[k]?.guide;
const guideMeta = (L, p) => `<p class="by">${esc(GF[L.lang].updated)}: <time datetime="${p.date}">${new Date(p.date + 'T12:00Z').toLocaleDateString(L.locale.replace('_', '-'), { dateStyle: 'long', timeZone: 'UTC' })}</time>${p.guide ? `<span class="by-t">${esc(TUI[L.lang].by)}: <a href="${path(L, 'team')}">${esc(TUI[L.lang].byName)}</a></span>` : ''}</p>`;
const guideEnd = (L, p) => `<section class="sec"><div class="wrap"><p class="note">${esc(GF[L.lang].note)}${p.src ? ` ${esc(GF[L.lang].source)}: ${p.src.map((u) => `<a href="${u}" rel="noopener">${new URL(u).host.replace('www.', '')}</a>`).join(', ')}.` : ''}</p></div></section>`;

const personId = (k) => `${cfg.url}/#${k}`;
const personLd = (L, k) => { const x = PEOPLE[k], p = L.pages[k], words = x.name[L.lang].split(' '), familyName = words.pop(), givenName = words.join(' '); return { '@type': 'Person', '@id': personId(k), name: x.name[L.lang], givenName, familyName, alternateName: [...new Set([x.name.en, x.name.en.replace('İ', 'I').replace('ş', 's'), x.name.ru, ...(x.also ?? [])])].filter((n) => n !== x.name[L.lang]), jobTitle: p.role, description: p.desc, url: abs(path(L, k)), email: x.email, telephone: cfg.people[k].phone[0], worksFor: { '@id': cfg.url + '/#organization' }, workLocation: { '@type': 'City', name: L.lang === 'tr' ? 'Moskova' : L.lang === 'ru' ? 'Москва' : 'Moscow' }, knowsLanguage: x.langs, knowsAbout: p.related.map((r) => L.pages[r].short), ...(PIC[k] || x.portrait ? { image: abs(`/assets/img/${PIC[k] ? PIC[k] + '-1600' : x.portrait[0]}.webp`) } : {}), ...(x.credentials ? { hasCredential: x.credentials.map((name) => ({ '@type': 'EducationalOccupationalCredential', name, credentialCategory: 'certificate' })) } : {}), ...(x.sameAs.length ? { sameAs: x.sameAs } : {}) }; };
function schema(L, k) {
  const p = L.pages[k], url = abs(path(L, k)), org = cfg.url + '/#organization';
  const g = [
    { '@type': 'ProfessionalService', '@id': org, name: cfg.brand, alternateName: ['Coşkun Partners', 'Coskun Partners Global'], url: abs(path(DEF, 'home')), logo: abs('/assets/logo.png'), image: abs(`/assets/og-${L.lang}.png`), description: L.pages.home.desc,
      email: mails(L)[0], telephone: ordered(L).map(([, x]) => x.phone[0]), address: { '@type': 'PostalAddress', streetAddress: L.ui.address.slice(0, 2).join(', '), addressLocality: L.lang === 'tr' ? 'Moskova' : L.lang === 'ru' ? 'Москва' : 'Moscow', postalCode: cfg.postalCode, addressCountry: 'RU' },
      geo: { '@type': 'GeoCoordinates', latitude: cfg.geo[0], longitude: cfg.geo[1] }, hasMap: cfg.map, openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
      areaServed: [{ '@type': 'Country', name: 'Russia' }, { '@type': 'Country', name: 'Türkiye' }], knowsLanguage: ['tr', 'ru', 'en'], knowsAbout: SERVICES.filter((s) => !EVENTS.includes(s)).map((s) => L.pages[s].short) },
    { '@type': 'WebSite', '@id': cfg.url + '/#website', url: cfg.url + '/', name: cfg.brand, alternateName: 'Coskun Partners Global', publisher: { '@id': org }, inLanguage: ['tr', 'en', 'ru'] },
    { '@type': p.person ? 'ProfilePage' : p.people ? 'AboutPage' : k === 'contact' ? 'ContactPage' : 'WebPage', '@id': url + '#webpage', url, name: p.title, description: p.desc, inLanguage: L.lang, isPartOf: { '@id': cfg.url + '/#website' }, about: { '@id': p.person ? personId(p.person) : org }, ...(p.person ? { mainEntity: { '@id': personId(p.person) } } : k === 'team' ? { mainEntity: { '@id': org } } : {}), ...(p.date ? { dateModified: p.date } : {}) },
  ];
  if (p.people || p.person) { const ks = p.person ? [p.person] : Object.keys(PEOPLE); g[0].employee = ks.map((x) => ({ '@id': personId(x) })); g.push(...ks.map((x) => personLd(L, x))); }
  if (k !== 'home') g.push({ '@type': 'BreadcrumbList', itemListElement: [['home', L.ui.home], ...(p.parent ? [[p.parent, L.pages[p.parent].nav]] : []), [k, p.nav]].map(([x, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path(L, x)) })) });
  if (SERVICES.includes(k)) g.push({ '@type': 'Service', '@id': url + '#service', name: p.short, serviceType: p.short, description: p.lead, url, provider: { '@id': org }, areaServed: { '@type': 'Country', name: 'Russia' }, ...(p.offers ? { hasOfferCatalog: { '@type': 'OfferCatalog', name: p.h1, itemListElement: p.offers.map((price, i) => ({ '@type': 'Offer', price, priceCurrency: 'EUR', url, itemOffered: { '@type': 'Service', name: p.sections[0].items[i][0], description: p.sections[0].items[i][4].join('; ') } })) } } : {}) });
  // Google accepts Event markup only on a page about one event, so the calendar gets a plain list.
  if (p.calendar) g.push({ '@type': 'ItemList', name: p.h1, itemListElement: [...FAIRS].sort((a, b) => a.start.localeCompare(b.start)).map((f, i) => ({ '@type': 'ListItem', position: i + 1, name: `${f.name} 2027`, ...(L.pages[f.key] ? { url: abs(path(L, f.key)) } : {}) })) });
  if (p.event) FAIRS.filter((f) => f.key === p.event).forEach((f) => g.push({ '@type': 'Event', name: `${f.name} 2027`, description: p.desc, url, image: abs(`/assets/img/${PIC[k]}-1600.webp`), eventStatus: 'https://schema.org/EventScheduled', organizer: { '@type': 'Organization', name: 'ITE Group', url: 'https://ite.group/' }, startDate: f.start, endDate: f.end, eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', location: f.vdnh ? { '@type': 'Place', name: 'VDNH EXPO', address: { '@type': 'PostalAddress', streetAddress: '119 Prospekt Mira', addressLocality: 'Moscow', addressCountry: 'RU' } } : { '@type': 'Place', name: 'Crocus Expo', address: { '@type': 'PostalAddress', addressLocality: 'Krasnogorsk', addressRegion: 'Moscow Oblast', addressCountry: 'RU' } } }));
  if (p.guide) g.push({ '@type': 'Article', headline: p.h1, description: p.desc, inLanguage: L.lang, datePublished: p.date, dateModified: p.date, author: { '@id': org }, publisher: { '@id': org }, mainEntityOfPage: url });
  if (p.faq?.length) g.push({ '@type': 'FAQPage', '@id': url + '#faq', inLanguage: L.lang, mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });
  return ld({ '@context': 'https://schema.org', '@graph': g });
}

const langNav = (L, pathOf) => `<div class="langs" role="group" aria-label="${esc(L.ui.langLabel)}">${langs.map((M) => `<a href="${pathOf(M)}" hreflang="${M.lang}" lang="${M.lang}" title="${M.name}"${M === L ? ' aria-current="true"' : ''}>${M.code}</a>`).join('')}</div>`;

function layout(L, k, body, { noindex, gt } = {}) {
  const pathOf = gt ? (M) => GT.url(M, gt) : (M) => path(M, k);
  const [gTitle, gDesc, gRobots] = gt ? GT.meta(L, gt) : [];
  const p = gt ? { title: gTitle, desc: gDesc } : L.pages[k], u = L.ui, url = abs(pathOf(L));
  const robots = gRobots === 'noindex' ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1';
  const cur = (x) => (x === k && !noindex && !gt ? ' aria-current="page"' : '');
  const link = (x, t = L.pages[x].nav) => `<a href="${path(L, x)}"${cur(x)}>${esc(t)}</a>`;
  const fonts = (L.lang === 'ru' ? ['cyrillic'] : ['latin']).flatMap((s) => ['geologica', 'golos-text'].map((f) => `<link rel="preload" href="/assets/fonts/${f}-${s}-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`)).join('');
  const title = noindex ? `${u.notFoundT} | ${cfg.brand}` : p.title;
  return `<!doctype html>
<html lang="${L.lang}" dir="${L.dir ?? 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
${noindex ? '<meta name="robots" content="noindex">' : `<meta name="description" content="${esc(p.desc)}"><meta name="robots" content="${robots}">
<link rel="canonical" href="${url}">
${gt ? '' : `<link rel="alternate" type="text/markdown" href="${mdPath(L, k)}">`}${langs.map((M) => `<link rel="alternate" hreflang="${M.lang}" href="${abs(pathOf(M))}">`).join('')}<link rel="alternate" hreflang="x-default" href="${abs(pathOf(DEF))}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${cfg.brand}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="${L.locale}">${langs.filter((M) => M !== L).map((M) => `<meta property="og:locale:alternate" content="${M.locale}">`).join('')}<meta property="og:image" content="${abs(`/assets/og-${L.lang}.png`)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
${gt ? ld(GT.schema(L, gt, abs)) : schema(L, k)}`}
${cfg.yandexVerification ? `<meta name="yandex-verification" content="${esc(cfg.yandexVerification)}">` : ''}${cfg.googleVerification ? `<meta name="google-site-verification" content="${esc(cfg.googleVerification)}">` : ''}
<meta name="theme-color" content="#0d1f36"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon.png" sizes="96x96" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
${fonts}<link rel="stylesheet" href="/assets/site.css?v=${cssV}">${gt || k === 'home' || hasForm(L, k) || L.pages[k]?.planner ? `<link rel="stylesheet" href="/assets/gt.css?v=${gcssV}">` : ''}${cfg.ga4 || cfg.metrika ? `<script src="/assets/ga.js?v=${gaV}" data-id="${cfg.ga4Langs.includes(L.lang) ? cfg.ga4 : ''}" data-ym="${cfg.metrika}" data-host="${new URL(cfg.url).hostname}" defer></script>` : ''}${gt === 'fit' ? `<script type="module" src="/assets/fit.js?v=${hash('src/assets/fit.js')}"></script>` : ''}${gt || hasForm(L, k) ? `<script src="/assets/gt.js?v=${gjsV}" defer></script>` : ''}<script src="/assets/site.js?v=${jsV}" defer></script></head>
<body${gt ? ' class="gt"' : ''}><a class="skip" href="#main">${esc(u.skip)}</a>
<header class="top"><div class="wrap"><a class="brand" href="${path(L, 'home')}" aria-label="${cfg.brand}">${logo()}${wordmark}</a>
<nav class="desk" aria-label="${esc(u.menu)}">${navGroups(L).map(([t, xs]) => `<details class="drop"${xs.includes(k) && !gt ? ' data-on' : ''}><summary>${esc(t)}</summary><div>${xs.map((x) => link(x, L.pages[x].short)).join('')}</div></details>`).join('')}${GT.mega(L)}${link('about')}${link('contact')}</nav>
${langNav(L, pathOf)}<a class="btn gold small" href="${path(L, 'contact')}">${esc(u.quote)}</a>
<details class="mob"><summary>${esc(u.menu)}</summary><nav aria-label="${esc(u.menu)}">${navGroups(L).map(([t, xs]) => `<details class="acc" open><summary>${esc(t)}</summary>${xs.map((x) => link(x, L.pages[x].short)).join('')}</details>`).join('')}${GT.mega(L, true)}${link('about')}${link('refs')}${link('contact')}</nav></details></div></header>
<main id="main">${body}</main>
<footer><div class="wrap"><div class="f-brand"><a class="brand" href="${path(L, 'home')}" aria-label="${cfg.brand}">${logo()}${wordmark}</a><p>${esc(u.footer)}</p></div>
${navGroups(L).map(([t, xs]) => `<nav aria-label="${esc(t)}"><h2>${esc(t)}</h2>${xs.map((x) => link(x, L.pages[x].nav)).join('')}</nav>`).join('')}
<div itemscope itemtype="https://schema.org/Organization" class="org"><meta itemprop="name" content="${cfg.brand}"><link itemprop="url" href="${cfg.url}/"><h2>${esc(L.pages.contact.nav)}</h2>${ordered(L).map(([x, c]) => `<b class="who">${esc(PEOPLE[x].name[L.lang])}</b><a itemprop="telephone" content="${c.phone[0]}" href="tel:${c.phone[0]}">${c.phone[1]}</a><a itemprop="email" href="mailto:${c.email}">${c.email}</a>`).join('')}<h2>${esc(u.office)}</h2><address itemprop="address" itemscope itemtype="https://schema.org/PostalAddress"><meta itemprop="postalCode" content="${cfg.postalCode}"><span itemprop="streetAddress">${esc(u.address[0])}<br>${esc(u.address[1])}</span><br><span itemprop="addressLocality">${esc(u.address[2].split(', ')[0])}</span>, <span itemprop="addressCountry">${esc(u.address[2].split(', ')[1])}</span></address><a href="${cfg.map}" rel="noopener">${esc(u.map)}</a></div>
<div><a href="${GT.url(L, 'hub')}">Global Trading</a>${link('about')}${link('team')}${link('refs')}</div>
<p class="legal">© ${new Date().getFullYear()} ${cfg.brand}. ${esc(u.rights)} <a href="${path(L, 'faq')}">${esc(L.pages.faq.nav)}</a> <a href="${path(L, 'index')}">${esc(L.pages.index.nav)}</a> <a href="${path(L, 'privacy')}">${esc(L.pages.privacy.nav)}</a>${cfg.ga4 || cfg.metrika ? ` <button type="button" data-consent="open">${esc(u.consent.open)}</button>` : ''}<span>${esc(photoNote[L.lang])}</span></p></div></footer>
${k === 'contact' || gt === 'rfq' || gt === 'supplier' ? '' : `<div class="quick"><a href="tel:${cfg.people[owner(L)].phone[0]}">${esc(u.call)}</a><a ${wa(L, gt ?? k, gt ? GT.waName(L, gt) : '')} rel="noopener">WhatsApp</a></div>`}
${cfg.ga4 || cfg.metrika ? `<section id="consent" aria-label="${esc(u.consent.open)}" hidden><p>${esc(u.consent.text)} <a href="${path(L, 'privacy')}">${esc(L.pages.privacy.nav)}</a></p><div><button type="button" data-consent="no">${esc(u.consent.no)}</button><button type="button" data-consent="yes">${esc(u.consent.yes)}</button></div></section>` : ''}
</body></html>`;
}

// Plain Markdown copy of each corporate page for AI assistants. Served with noindex so it never competes with the HTML page.
const mdPath = (L, k) => `/md/${L.lang}/${L.pages[k].slug.replace('/', '-') || 'index'}.md`;
function markdown(L, k) {
  const p = L.pages[k], ab = (s) => s.replace(/\[\[(\w+)\|(.+?)\]\]/g, (_, x, t) => `[${t}](${abs(path(L, x))})`), row = (r) => `| ${r.map((c) => ab(c)).join(' | ')} |`;
  const tbl = (h, rs) => `${row(h)}\n|${h.map(() => '---').join('|')}|\n${rs.map(row).join('\n')}`;
  const sec = (s) => `## ${s.h}\n\n${s.type === 'table' ? `${s.p ? ab(s.p) + '\n\n' : ''}${tbl(s.head, s.rows)}` : s.type === 'refs' ? REFS.map((r) => `- **${r.name}** (${r[L.lang][0]}): ${r[L.lang][1]}. ${r[L.lang][2]}${r[L.lang][3] ? ` ${r[L.lang][3]}.` : ''} ${RUI[L.lang][6]}: ${PEOPLE[r.who].name[L.lang]}.`).join('\n') : s.type === 'text' || s.type === 'znak' ? s.p.map(ab).join('\n\n') : `${s.p ? ab(s.p) + '\n\n' : ''}${s.items.map(([t, x, price, time, inc], i) => `${s.type === 'steps' ? i + 1 + '.' : '-'} **${t}:** ${ab(x)}${price ? ` ${price}, ${time}. ${inc.join('; ')}.` : ''}`).join('\n')}`}`;
  const home = k === 'home' ? [`## ${p.fairH}\n\n${p.fairP}\n\n${FAIR.map((x) => `- [${L.pages[x].short}](${abs(path(L, x))}): ${L.pages[x].blurb}`).join('\n')}`, `## ${p.delH}\n\n${p.delP}\n\n${DELEG.map((x) => `- [${L.pages[x].short}](${abs(path(L, x))}): ${L.pages[x].blurb}`).join('\n')}`, `## ${p.setH}\n\n${p.setP}\n\n${SETUP.map((x) => `- [${L.pages[x].short}](${abs(path(L, x))}): ${L.pages[x].blurb}`).join('\n')}`, `## ${p.pathH}\n\n${tbl(p.pathHead, p.paths.map(([a, b, c]) => [a, b, c]))}`] : [];
  const contactMd = k === 'contact' ? [`${ordered(L).map(([k, x]) => `- ${PEOPLE[k].name[L.lang]}, ${L.ui.phoneWa} (${waLangs[L.lang][k]}): ${x.phone[1]}, ${x.email}`).join('\n')}\n- ${L.ui.office}: ${L.ui.address.join(', ')}\n- ${L.ui.postal}: ${cfg.postalCode}\n- ${L.ui.way}\n- ${L.ui.hours}: ${L.ui.hoursText}. ${L.ui.hoursNote}`] : [];
  return [`# ${p.h1}`, `${abs(path(L, k))}`, ...(p.role ? [p.role] : []), p.lead, ...(p.people ? Object.keys(PEOPLE).map((x) => `- [${PEOPLE[x].name[L.lang]}](${abs(path(L, x))}), ${L.pages[x].role}: ${L.pages[x].blurb}`) : []), ...home, ...contactMd, ...(k === 'index' ? indexGroups(L).map(([t, xs]) => `## ${t}\n\n${xs.map(([n, u]) => `- [${n}](${abs(u)})`).join('\n')}`) : []), ...(k === 'faq' ? hubList(L).map(([t, ps]) => `## ${t}\n\n${ps.map(([x, qs]) => `### ${L.pages[x].short ?? L.pages[x].nav}\n\n${qs.map(([q, a]) => `- [${q}](${abs(a)})`).join('\n')}`).join('\n\n')}`) : []), ...(p.sections ?? []).map(sec), ...(p.faq?.length ? [`## ${L.ui.faq}`, ...p.faq.map(([q, a]) => `### ${q}\n\n${ab(a)}`)] : [])].join('\n\n') + '\n';
}

// Site index groups, shared by the HTML page and its Markdown copy: [heading, [[title, address], ...]].
function indexGroups(L) {
  const g = L.pages.index.groups, page = (k) => [L.pages[k].short ?? L.pages[k].nav, path(L, k)], gt = (k) => [GT.meta(L, k)[0].split(' | ')[0], GT.url(L, k)];
  const open = GT.keys.filter((k) => GT.meta(L, k)[2] !== 'noindex');
  return [...navGroups(L).map(([t, ks]) => [t, ks.map(page)]), [g.guides, [...keys.filter((k) => L.pages[k].guide).map(page), ...open.filter((k) => k.startsWith('g:')).map(gt)]],
    [g.trade, open.filter((k) => !/^(p|cat|g):/.test(k)).map(gt)], [g.industries, open.filter((k) => k.startsWith('cat:')).map(gt)], [g.products, open.filter((k) => k.startsWith('p:')).map(gt)], [g.company, ['home', 'faq', 'about', 'team', 'refs', 'bora', 'ismet', 'contact', 'privacy'].map(page)]];
}
// Partners side by side; the profile page carries the detail.
const peopleBlock = (L) => `<section class="sec duo-s"><div class="wrap"><div class="head"><h2>${esc(TUI[L.lang].h)}</h2><p>${esc(TUI[L.lang].p)}</p></div><div class="duo">${Object.entries(PEOPLE).map(([k, x]) => { const p = L.pages[k]; return `<article>${PIC[k] ? `<figure>${picture(L, PIC[k], '(max-width:56rem) 92vw, 38rem')}</figure>` : ''}<h3><a href="${path(L, k)}">${esc(x.name[L.lang])}</a></h3><p class="role">${esc(p.role)}</p><p>${esc(p.blurb)}</p><p class="acts"><a href="${path(L, k)}">${esc(TUI[L.lang].more)}</a> <a href="mailto:${x.email}">${esc(TUI[L.lang].write)}</a></p></article>`; }).join('')}</div></div></section>`;
// Question centre: [topic, [[page key, [[question, address], ...]], ...]].
const hubList = (L) => Object.entries(hubGroups).map(([t, ks]) => [L.pages.faq.names[t], ks.filter((k) => L.pages[k]?.faq?.length).map((k) => [k, L.pages[k].faq.map(([q], i) => [q, `${path(L, k)}#q${i + 1}`])])]);
function hub(L) {
  const u = L.pages.faq.hub;
  return `<section class="sec hub-s"><div class="wrap"><div class="hub-q"><label for="hubq">${esc(u.search)}</label><input id="hubq" type="search" placeholder="${esc(u.ph)}" autocomplete="off"><p class="hub-none" role="status" hidden>${esc(u.none)}</p></div></div></section>
${hubList(L).map(([t, ps]) => block(t, `<div class="faq hub">${ps.map(([k, qs]) => `<details><summary><h3>${esc(L.pages[k].short ?? L.pages[k].nav)}</h3><span>${qs.length} ${esc(u.count)}</span></summary><ul>${qs.map(([q, a]) => `<li><a href="${a}">${esc(q)}</a></li>`).join('')}</ul></details>`).join('')}</div>`, 'hub-g')).join('\n')}`;
}
function inner(L, k) {
  const p = L.pages[k];
  const act = SERVICES.includes(k) ? `<div class="btns"><a class="btn gold" href="${path(L, 'contact')}">${esc(L.ui.quote)}</a><a class="btn line" ${wa(L, k)} rel="noopener">${esc(L.ui.whatsapp)}</a></div>` : '';
  const pic = PIC[k], text = `<nav class="crumb" aria-label="Breadcrumb"><a href="${path(L, 'home')}">${esc(L.ui.home)}</a><span aria-hidden="true">/</span>${p.parent ? `<a href="${path(L, p.parent)}">${esc(L.pages[p.parent].nav)}</a><span aria-hidden="true">/</span>` : ''}<span aria-current="page">${esc(p.nav)}</span></nav><h1>${esc(p.h1)}</h1>${p.role ? `<p class="role">${esc(p.role)}</p>` : ''}<p class="lead">${esc(p.lead)}</p>${p.guide ? '' : act}${p.person ? `<div class="btns"><a class="btn gold" href="mailto:${PEOPLE[p.person].email}">${esc(TUI[L.lang].write)}</a>${PEOPLE[p.person].sameAs.filter((u) => u.includes('linkedin.com/')).map((u) => `<a class="btn line" href="${u}" target="_blank" rel="noopener">${esc(TUI[L.lang].li)}</a>`).join('')}</div>` : ''}${p.date ? guideMeta(L, p) : ''}`;
  const face = p.person && !pic && PEOPLE[p.person].portrait;
  const head = face ? `<section class="page-h person"><div class="wrap"><picture class="face"><source type="image/avif" srcset="/assets/img/${face[0]}.avif"><img src="/assets/img/${face[0]}.webp" width="${face[1]}" height="${face[1]}" alt="${esc(PEOPLE[p.person].portraitAlt[L.lang])}" fetchpriority="high" decoding="async"></picture>${text}</div></section>` : pic ? `<section class="split-h"><div class="sh-t"><div>${text}</div></div><figure class="sh-i">${picture(L, pic, '(max-width:56rem) 100vw, 44vw', true)}</figure></section>` : `<section class="page-h${p.guide ? ' read' : ''}"><div class="wrap">${text}</div>${p.guide ? '' : logo('ph-m')}</section>`;
  return `${head}${p.people ? peopleBlock(L) : ''}
${k === 'index' ? `<section class="sec"><div class="wrap dir">${indexGroups(L).map(([t, xs]) => `<div><h2>${esc(t)}</h2><ul>${xs.map(([n, u]) => `<li><a href="${u}">${esc(n)}</a></li>`).join('')}</ul></div>`).join('')}</div></section>` : k === 'faq' ? hub(L) : k === 'contact' ? contact(L) : p.sections.map((s) => section(L, s)).join('\n')}${refBlock(L, k)}${faqBlock(L, p.faq)}${p.guide || p.src ? guideEnd(L, p) : ''}${p.planner ? plannerForm(L) : ''}${hasForm(L, k) ? leadForm(L, k) : ''}${guidesFor[k] ? block(GF[L.lang].guides, serviceRows(L, guidesFor[k])) : ''}${p.related ? block(L.ui.related, serviceRows(L, p.related), 'rel') : ''}${k === 'contact' || k === 'privacy' ? '' : cta(L, k)}`;
}

const keys = Object.keys(tr.pages);
rmSync(out, { recursive: true, force: true });
mkdirSync(out + '/assets', { recursive: true });
cpSync('src/assets', out + '/assets', { recursive: true });
writeFileSync(out + '/assets/wordmark.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${wordBox}"><path id="w" fill="currentColor" d="${word}"/></svg>`);
if (existsSync('src/static')) cpSync('src/static', out, { recursive: true });

for (const L of langs) for (const k of keys) {
  const dir = out + path(L, k);
  mkdirSync(dir, { recursive: true });
  writeFileSync(dir + 'index.html', layout(L, k, k === 'home' ? home(L) : inner(L, k)));
  mkdirSync(`${out}/md/${L.lang}`, { recursive: true });
  writeFileSync(out + mdPath(L, k), markdown(L, k));
}
for (const L of langs) for (const key of GT.keys) {
  const dir = out + GT.url(L, key);
  mkdirSync(dir, { recursive: true });
  writeFileSync(dir + 'index.html', layout(L, 'home', GT.render(L, key), { gt: key }));
}
writeFileSync(out + '/404.html', layout(tr, 'home', `<section class="page-h"><div class="wrap">${langs.map((L) => `<div class="nf" lang="${L.lang}">${L === tr ? `<h1>${esc(L.ui.notFoundT)}</h1>` : `<h2>${esc(L.ui.notFoundT)}</h2>`}<p>${esc(L.ui.notFoundP)} <a href="${path(L, 'home')}">${esc(L.ui.backHome)}</a></p></div>`).join('')}</div></section>`, { noindex: true }));

// Sitemap index, then one file per language and page group.
const smUrl = (pathOf, L, lastmod) => `<url><loc>${abs(pathOf(L))}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}${langs.map((M) => `<xhtml:link rel="alternate" hreflang="${M.lang}" href="${abs(pathOf(M))}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${abs(pathOf(DEF))}"/></url>`;
const gtKeys = GT.keys.filter((k) => GT.meta(tr, k)[2] !== 'noindex');
const pageUrls = (L, ks) => ks.map((k) => smUrl((M) => path(M, k), L, L.pages[k].date)), isGuide = (k) => !!tr.pages[k].guide;
const groups = { services: (L) => pageUrls(L, SERVICES), guides: (L) => [...pageUrls(L, keys.filter(isGuide)), ...gtKeys.filter((k) => k.startsWith('g:')).map((k) => smUrl((M) => GT.url(M, k), L, GT.lastmod))], company: (L) => pageUrls(L, keys.filter((k) => !SERVICES.includes(k) && !isGuide(k))), trade: (L) => gtKeys.filter((k) => !/^(p|cat|g):/.test(k)).map((k) => smUrl((M) => GT.url(M, k), L, GT.lastmod)), industries: (L) => gtKeys.filter((k) => k.startsWith('cat:')).map((k) => smUrl((M) => GT.url(M, k), L, GT.lastmod)), products: (L) => gtKeys.filter((k) => k.startsWith('p:')).map((k) => smUrl((M) => GT.url(M, k), L, GT.lastmod)) };
const maps = [];
for (const L of langs) for (const [g, f] of Object.entries(groups)) {
  const urls = f(L); if (!urls.length) continue;
  maps.push(`/sitemap-${L.lang}-${g}.xml`);
  writeFileSync(out + maps.at(-1), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
}
writeFileSync(out + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${maps.map((m) => `<sitemap><loc>${abs(m)}</loc></sitemap>`).join('\n')}\n</sitemapindex>\n`);
writeFileSync(`${out}/${cfg.indexNowKey}.txt`, cfg.indexNowKey);
const rules = 'Allow: /\nDisallow: /admin/\nDisallow: /api/';
writeFileSync(out + '/robots.txt', `# Search engines and AI assistants are welcome.\nUser-agent: *\n${rules}\n\n# Yandex: ad and filter parameters do not create new pages\nUser-agent: Yandex\n${rules}\nClean-param: utm_source&utm_medium&utm_campaign&utm_term&utm_content&yclid&gclid&ysclid&region\n\nSitemap: ${cfg.url}/sitemap.xml\n`);
const llmsHead = `# ${cfg.brand}\n\n> ${en.pages.home.lead}\n\n- Partners: ${Object.keys(PEOPLE).map((k) => `${PEOPLE[k].name.en} (${en.pages[k].role})`).join('; ')}\n- Office: ${en.ui.address.join(', ')}\n${Object.entries(cfg.people).map(([k, x]) => `- ${PEOPLE[k].name.en}, phone and WhatsApp (${waLangs.en[k]}): ${x.phone[1]}, ${x.email}`).join('\n')}\n- Languages: Turkish, English, Russian\n- Website: ${cfg.url}/ (English /en/, Turkish /tr/, Russian /ru/)\n- Markdown copies: ${langs.map((L) => abs(`/md/${L.lang}/index.md`)).join(', ')}\n`;
const llmsList = (L) => `## ${L.name}\n\n${keys.filter((k) => !['privacy', 'index'].includes(k)).map((k) => `- [${L.pages[k].h1}](${abs(path(L, k))}): ${L.pages[k].desc}`).join('\n')}\n\n### Global Trading (${L.name})\n\n${gtKeys.map((k) => `- [${GT.meta(L, k)[0].split(' | ')[0]}](${abs(GT.url(L, k))}): ${GT.meta(L, k)[1]}`).join('\n')}`;
writeFileSync(out + '/llms.txt', `${llmsHead}\n${[DEF, ...langs.filter((L) => L !== DEF)].map(llmsList).join('\n\n')}\n`);
const qa = (xs) => (xs ?? []).map(([q, a]) => `#### ${q}\n\n${plain(a)}`).join('\n\n');
// Second way for Yandex to verify the site, because "/" redirects by language.
if (cfg.yandexVerification) writeFileSync(`${out}/yandex_${cfg.yandexVerification}.html`, `<html><head><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"></head><body>Verification: ${cfg.yandexVerification}</body></html>\n`);
writeFileSync(out + '/llms-full.txt', `${llmsHead}\nProducts below are sourced on request. Origin, price, capacity and availability are confirmed only in a written quotation.\n\n## Services\n\n${[...SERVICES, ...keys.filter((k) => en.pages[k].guide)].map((k) => { const p = en.pages[k]; return `### ${p.h1}\n\nURL: ${abs(path(en, k))}\n\n${p.lead}\n\n${qa(p.faq)}`; }).join('\n\n')}\n\n## Global Trading products\n\n${GT.products.map((p) => `### ${p.en.name}\n\nURL: ${abs(GT.url(en, 'p:' + p.key))}\nHS heading: ${p.hs}\n\n${p.en.lead}\n\n- Grades: ${p.en.grades.join('; ')}\n- Applications: ${p.en.uses.join('; ')}\n- Values to specify: ${p.en.spec.join('; ')}\n\n${qa(p.en.faq)}`).join('\n\n')}\n\n## Guides\n\n${GT.T.en.guides.map((g, i) => `### ${g[3]}\n\nURL: ${abs(GT.url(en, 'g:' + i))}\n\n${g[4]}\n\n${g[5].map(([h, x]) => `- ${h}: ${x}`).join('\n')}`).join('\n\n')}\n`);
console.log(`Built ${langs.length * (keys.length + GT.keys.length)} pages into ${out}/ (${GT.keys.length} Global Trading pages per language)`);
