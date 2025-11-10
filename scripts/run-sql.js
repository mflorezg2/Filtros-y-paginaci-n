// scripts/run-sql.js
const fs = require('fs');
const { Client } = require('pg');

(async () => {
  const sql = fs.readFileSync('scripts/seed_museums.sql', 'utf8');

  const client = new Client({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: '123',
    database: 'museum',
  });

  try {
    await client.connect();
    await client.query(sql);
    console.log('✅ Seed ejecutado con éxito.');
  } catch (err) {
    console.error('❌ Error ejecutando el seed:', err);
    process.exitCode = 1;
  } finally {
    await client.end();
  }
})();
