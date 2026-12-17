import type { Payload } from 'payload';
import { migrations } from './migrations';
import { seedIfNeeded } from './seed';

// What the admin does each time it starts against a database:
//
//   1. in production, bring the database structure up to date (migrations);
//   2. load any starting content that has not been loaded yet (seed).
//
// Both run under a database-wide lock. When several copies of the site start at
// the same moment — a deployment that scales out, or the build's parallel
// workers — the first does the work and the others wait, then find nothing left
// to do. Without the lock they would all create the same tables and content.

// Any fixed number works; this one is "TVT" on a phone keypad.
const STARTUP_LOCK = 888;

type Client = { query: (sql: string, values?: unknown[]) => Promise<{ rows: Record<string, unknown>[] }>; release: () => void };
type Pool = { connect: () => Promise<Client> };

export async function runStartup(payload: Payload) {
  const pool = (payload.db as unknown as { pool?: Pool }).pool;
  if (!pool) return;

  // The lock belongs to one connection, so hold that connection until the work is done.
  const client = await pool.connect();
  try {
    await client.query('select pg_advisory_lock($1)', [STARTUP_LOCK]);

    // On Replit, the Publish flow manages production schema migrations by
    // diffing development against production. Running Payload's own DDL
    // migrations during `next build` / startup collides with that step.
    const replitManagesSchema =
      Boolean(process.env.REPL_ID || process.env.REPLIT_DEPLOYMENT) &&
      process.env.REPLIT_DATABASE_MIGRATIONS !== 'app';

    if (process.env.NODE_ENV === 'production' && !replitManagesSchema) {
      await migrate(payload, client);
    }

    try {
      await seedIfNeeded(payload);
    } catch (error) {
      // Missing starting content must never stop the site from starting.
      payload.logger.error({ err: error, msg: 'First-run seed did not complete' });
    }
  } finally {
    await client.query('select pg_advisory_unlock($1)', [STARTUP_LOCK]).catch(() => undefined);
    client.release();
  }
}

async function migrate(payload: Payload, client: Client) {
  // A database first used by `npm run dev` had its structure pushed directly and is
  // marked so. Migrating it would mean rebuilding it, so it is left as it is.
  const table = await client.query("select to_regclass('payload_migrations') as name");
  if (table.rows[0]?.name) {
    const pushed = await client.query('select 1 from payload_migrations where batch = -1 limit 1');
    if (pushed.rows.length) {
      payload.logger.warn(
        'This database was set up in development mode, so migrations are skipped. Use a separate, empty database for production.',
      );
      return;
    }
  }
  // The generated files are typed for Postgres; the general `migrate` signature is looser.
  await payload.db.migrate({ migrations: migrations as never });
}
