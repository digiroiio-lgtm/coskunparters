// Post-build checks: links resolve, metadata is unique and complete, languages stay in step.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import cfg from './site.config.mjs';
import tr from './src/content/tr.mjs';
import en from './src/content/en.mjs';
import ru from './src/content/ru.mjs';
import WA from './src/content/wa-messages.mjs';
const errors = [], seen = { title: new Map(), desc: new Map() };
const files = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html') && !/^yandex_\w+\.html$/.test(f));
for (const f of files) {
  const h = readFileSync('dist/' + f, 'utf8');
  const fail = (m) => errors.push(`${f}: ${m}`);
  if (!f.startsWith('admin/') && (h.match(/<h1[ >]/g) || []).length !== 1) fail('needs exactly one h1');
  for (const [, u] of h.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) if (!existsSync('dist' + u + (u.endsWith('/') ? 'index.html' : ''))) fail('broken link ' + u);
  if (/\[\[|undefined|NaN/.test(h)) fail('unrendered text');
  if (f === '404.html' || f.startsWith('admin/')) continue;
  const title = h.match(/<title>(.*?)<\/title>/)[1], desc = h.match(/name="description" content="(.*?)"/)[1];
  if (title.length > 68) fail(`title ${title.length} chars`);
  if (desc.length > 175 || desc.length < 70) fail(`description ${desc.length} chars`);
  for (const [k, v] of [['title', title], ['desc', desc]]) { if (seen[k].has(v)) fail(`duplicate ${k} with ${seen[k].get(v)}`); seen[k].set(v, f); }
  if ((h.match(/rel="alternate" hreflang=/g) || []).length !== 4) fail('hreflang set incomplete');
  for (const [, a] of h.matchAll(/hreflang="[^"]+" href="(https?:[^"]+)"/g)) if (!existsSync('dist' + a.replace(cfg.url, '') + 'index.html')) fail('hreflang target missing ' + a);
  if (/hreflang/.test(h) && !h.includes(`<link rel="canonical" href="${cfg.url}/${f.replace('index.html', '')}"`)) fail('canonical is not self-referencing');
  if (!/^(tr|en|ru)\//.test(f)) fail('page is outside its language folder');
  if (!h.includes(`hreflang="x-default" href="${cfg.url}/${cfg.defaultLang}/`)) fail('x-default must be ' + cfg.defaultLang);
  const ldData = JSON.parse(h.match(/ld\+json">(.*?)<\/script>/s)[1]), events = (ldData['@graph'] ?? []).filter((x) => x['@type'] === 'Event');
  if (events.length > 1) errors.push(f + ': more than one Event on a page'); // Google: one event per page
  for (const e of events) for (const x of ['image', 'organizer', 'eventStatus', 'location']) if (!e[x]) errors.push(f + ': Event without ' + x);
}
const sm = readdirSync('dist').filter((f) => /^sitemap-.*xml$/.test(f)).flatMap((f) => [...readFileSync('dist/' + f, 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]));
if (new Set(sm).size !== sm.length) errors.push('duplicate sitemap url');
for (const u of sm) { const f = 'dist' + u.replace(cfg.url, '') + 'index.html'; if (!existsSync(f)) errors.push('sitemap target missing ' + u); else if (/content="noindex/.test(readFileSync(f, 'utf8'))) errors.push('noindex page in sitemap ' + u); }
const indexable = files.filter((f) => /^(tr|en|ru)\//.test(f) && !/content="noindex/.test(readFileSync('dist/' + f, 'utf8'))).length;
if (indexable !== sm.length) errors.push(`sitemap has ${sm.length} pages, site has ${indexable}`);
import('./src/content/guides.mjs').then(({ default: g }) => { for (const L of ['tr', 'en', 'ru']) for (const p of Object.values(g[L])) if (p.draft && files.some((f) => f.includes(p.slug))) { console.error('draft guide was published: ' + p.slug); process.exitCode = 1; } });
// WhatsApp: every link, form and calculator on a page goes to the partner who answers in that language, with that page's own message.
const first = (m) => JSON.stringify(Object.keys(m)), msgs = {};
for (const L of ['en', 'ru']) { if (first(WA[L]) !== first(WA.tr)) errors.push(L + ': WhatsApp messages differ from tr'); for (const k of Object.keys(WA.tr)) if (k !== 'hi' && WA[L][k]?.[1].length !== WA.tr[k][1].length) errors.push(`${L}: WhatsApp lines differ for ${k}`); }
for (const f of files.filter((f) => /^(tr|en|ru)\//.test(f))) {
  const h = readFileSync('dist/' + f, 'utf8'), lang = f.slice(0, 2), want = cfg.people[cfg.route[lang]].phone[0].slice(1);
  const nums = [...h.matchAll(/(?:wa\.me\/|data-wa="|(?:"|&quot;)wa(?:No)?(?:"|&quot;):(?:"|&quot;))(\d{8,})/g)].map((m) => m[1]);
  if (!nums.length) errors.push(f + ': no WhatsApp link'); if (nums.some((n) => n !== want)) errors.push(f + ': WhatsApp goes to the wrong partner');
  for (const [, t, k] of h.matchAll(/wa\.me\/\d+\?text=([^"]+)" data-to="\w+" data-topic="(\w+)"/g)) { const text = decodeURIComponent(t), id = lang + k; if (/[{}]/.test(text)) errors.push(f + ': unfilled WhatsApp message'); if (!['product', 'cat', 'packages'].includes(k)) { if ((msgs[id] ??= text) !== text) errors.push(f + ': WhatsApp message differs within a topic'); } }
}
if (new Set(Object.values(msgs)).size !== Object.keys(msgs).length) errors.push('two topics share one WhatsApp message');
const shape = (L) => Object.fromEntries(Object.entries(L.pages).map(([k, p]) => [k, (p.sections || []).map((s) => s.type + (s.items || s.rows || s.p).length).join()]));
for (const L of [en, ru]) for (const [k, v] of Object.entries(shape(tr))) if (shape(L)[k] !== v) errors.push(`${L.lang}/${k}: sections differ from tr`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`${files.length} pages checked, no problems.`);
