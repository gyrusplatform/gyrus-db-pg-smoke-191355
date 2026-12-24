const http = require('node:http');
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
http.createServer(async (req, res) => {
  try {
    const result = await pool.query('SELECT id FROM smoke_record WHERE id=42');
    res.writeHead(result.rowCount === 1 ? 200 : 503);
    res.end(result.rowCount === 1 ? 'Gyrus database smoke test OK' : 'Fixture row missing');
  } catch {
    res.writeHead(503);
    res.end('Database unavailable');
  }
}).listen(8080, '0.0.0.0');
