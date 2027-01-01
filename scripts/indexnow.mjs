// Tells Yandex and Bing about all pages. Run by hand after going live: npm run indexnow
// Dry run (default) only lists what would be sent; add --send to submit.
import { readFileSync, readdirSync } from 'node:fs';
import cfg from '../site.config.mjs';
const host = new URL(cfg.url).host;
const urls = [...new Set(readdirSync('dist').filter((f) => /^sitemap-.*\.xml$/.test(f)).flatMap((f) => [...readFileSync('dist/' + f, 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])))];
if (!process.argv.includes('--send')) { console.log(`${urls.length} pages ready for ${host}. Add --send to submit.`); process.exit(0); }
if (host.endsWith('.vercel.app')) throw new Error('Only the live domain can be submitted');
// The key file proves the new site is live on this domain; the old site would not have it.
const k = await fetch(`${cfg.url}/${cfg.indexNowKey}.txt`);
if (!k.ok || (await k.text()).trim() !== cfg.indexNowKey) throw new Error(`The new site is not live on ${host} yet`);
for (const api of ['https://yandex.com/indexnow', 'https://www.bing.com/indexnow']) {
  const r = await fetch(api, { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host, key: cfg.indexNowKey, urlList: urls }) });
  console.log(api, r.status);
}
