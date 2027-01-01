// Local preview: serves dist/ and the API together. Usage: npm run dev
import http from 'node:http'; import { readFile } from 'node:fs/promises'; import { extname } from 'node:path';
import handler from '../server/app.mjs';
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };
const port = process.env.PORT || 3000;
http.createServer(async (req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.startsWith('/api/')) return handler(req, res);
  if (p === '/') { const al = req.headers['accept-language'] ?? ''; res.writeHead(307, { location: /^tr/i.test(al) ? '/tr/' : /^(ru|be|kk|uk)/i.test(al) ? '/ru/' : '/en/' }); return res.end(); } // same rule as vercel.json
  const f = 'dist' + (p.endsWith('/') ? p + 'index.html' : p);
  try { if (p.includes('..')) throw 0; const b = await readFile(f); res.setHeader('content-type', T[extname(f)] || 'application/octet-stream'); res.end(b); } catch { res.statusCode = 404; res.end(await readFile('dist/404.html')); }
}).listen(port, () => console.log(`http://localhost:${port}`));
