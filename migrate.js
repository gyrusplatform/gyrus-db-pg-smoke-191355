const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
async function main() {
  await pool.query('CREATE TABLE IF NOT EXISTS smoke_record (id integer primary key)');
  await pool.query('INSERT INTO smoke_record VALUES (42) ON CONFLICT DO NOTHING');
}
main().catch(() => { process.exitCode = 1; }).finally(() => pool.end());
