import pg from 'pg';

// Constants
const SCHEMA = `
  CREATE TABLE IF NOT EXISTS caught (
    game      text        NOT NULL,
    dex_no    integer     NOT NULL CHECK (dex_no > 0),
    caught_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (game, dex_no)
  )`;

/** Caught Pokémon per game in Postgres. */
export async function createStore(connectionString) {
  const pool = new pg.Pool({ connectionString });
  // Keep running when Postgres restarts
  pool.on('error', (err) =>
    console.error('Postgres connection lost:', err.message),
  );
  await pool.query(SCHEMA);

  return {
    async list(game) {
      const { rows } = await pool.query(
        'SELECT dex_no FROM caught WHERE game = $1 ORDER BY dex_no',
        [game],
      );
      return rows.map((r) => r.dex_no);
    },
    async set(game, numbers, caught) {
      if (caught) {
        await pool.query(
          'INSERT INTO caught (game, dex_no) SELECT $1, unnest($2::int[]) ON CONFLICT DO NOTHING',
          [game, numbers],
        );
      } else {
        await pool.query(
          'DELETE FROM caught WHERE game = $1 AND dex_no = ANY($2::int[])',
          [game, numbers],
        );
      }
    },
    /** Caught Pokémon of every game with exact times. */
    async all() {
      const { rows } = await pool.query(
        'SELECT game, dex_no, caught_at::text FROM caught ORDER BY game, dex_no',
      );
      return rows;
    },
    /** Swap everything for other rows or change nothing. */
    async replace(rows) {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        await client.query('DELETE FROM caught');
        await client.query(
          `INSERT INTO caught (game, dex_no, caught_at)
           SELECT game, dex_no, caught_at FROM jsonb_to_recordset($1::jsonb)
             AS copy (game text, dex_no integer, caught_at timestamptz)`,
          [JSON.stringify(rows)],
        );
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
    },
    close: () => pool.end(),
  };
}
