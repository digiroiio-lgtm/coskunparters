// Post-build checks: links resolve, metadata is unique and complete, languages stay in step.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import cfg from './site.config.mjs';
import tr from './src/content/tr.mjs';
import en from './src/content/en.mjs';
import ru from './src/content/ru.mjs';
const errors = [], seen = { title: new Map(), desc: new Map() };
const files = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'));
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
  JSON.parse(h.match(/ld\+json">(.*?)<\/script>/s)[1]);
}
const sm = readdirSync('dist').filter((f) => /^sitemap-.*xml$/.test(f)).flatMap((f) => [...readFileSync('dist/' + f, 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]));
if (new Set(sm).size !== sm.length) errors.push('duplicate sitemap url');
for (const u of sm) { const f = 'dist' + u.replace(cfg.url, '') + 'index.html'; if (!existsSync(f)) errors.push('sitemap target missing ' + u); else if (/content="noindex/.test(readFileSync(f, 'utf8'))) errors.push('noindex page in sitemap ' + u); }
const indexable = files.filter((f) => /^(tr|en|ru)\//.test(f) && !/content="noindex/.test(readFileSync('dist/' + f, 'utf8'))).length;
if (indexable !== sm.length) errors.push(`sitemap has ${sm.length} pages, site has ${indexable}`);
import('./src/content/guides.mjs').then(({ default: g }) => { for (const L of ['tr', 'en', 'ru']) for (const p of Object.values(g[L])) if (p.draft && files.some((f) => f.includes(p.slug))) { console.error('draft guide was published: ' + p.slug); process.exitCode = 1; } });
const shape = (L) => Object.fromEntries(Object.entries(L.pages).map(([k, p]) => [k, (p.sections || []).map((s) => s.type + (s.items || s.rows || s.p).length).join()]));
for (const L of [en, ru]) for (const [k, v] of Object.entries(shape(tr))) if (shape(L)[k] !== v) errors.push(`${L.lang}/${k}: sections differ from tr`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`${files.length} pages checked, no problems.`);
