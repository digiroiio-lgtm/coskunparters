// Creates tables and seeds the product list. Existing rows are never overwritten.
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { products, drafts } from '../src/gt/catalog.mjs';
if (!process.env.DATABASE_URL) { console.log('DATABASE_URL not set: skipping database setup'); process.exit(0); }
const c = new pg.Client({ connectionString: process.env.DATABASE_URL });
await c.connect();
try {
  await c.query('SELECT pg_advisory_lock(727001)');
  await c.query(readFileSync(new URL('../db/schema.sql', import.meta.url), 'utf8'));
  let n = 0;
  for (const p of [...products, ...drafts]) n += (await c.query('INSERT INTO products (key,name,categories,hs,status,featured,locked,restricted,builtin) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT (key) DO NOTHING', [p.key, p.en.name, p.cats, p.hs ?? null, p.status, !!p.featured, !!p.locked, !!p.restricted, !!p.en.lead])).rowCount;
  console.log(`Database ready, ${n} new products added`);
} finally { await c.end(); }
