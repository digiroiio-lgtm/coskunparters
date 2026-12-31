// Product state set in the admin panel, read at build time. Without a database the file catalogue is used as is.
import pg from 'pg';
export async function publishedState() {
  if (!process.env.DATABASE_URL) return null;
  const c = new pg.Client({ connectionString: process.env.DATABASE_URL });
  await c.connect(); // A connection error stops the build on purpose: never publish from stale state.
  try { return new Map((await c.query('SELECT key, status, featured, facts, content, categories, hs, restricted, builtin FROM products')).rows.map((r) => [r.key, r])); } finally { await c.end(); }
}
