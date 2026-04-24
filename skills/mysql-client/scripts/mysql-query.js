#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const mysql = require(path.join(__dirname, '..', 'node_modules', 'mysql2', 'promise'));

function argValue(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : null;
}

async function main() {
  const host = argValue('--host') || process.env.DB_HOST;
  const port = Number(argValue('--port') || process.env.DB_PORT || 3306);
  const user = argValue('--user') || process.env.DB_USER;
  const password = argValue('--password') || process.env.DB_PASSWORD;
  const database = argValue('--database') || process.env.DB_NAME;
  const sql = argValue('--sql');
  const file = argValue('--file');

  if (!host || !user || !database) {
    console.error('Missing connection info. Provide --host --user --database and optionally --password --port.');
    process.exit(1);
  }

  let query = sql;
  if (!query && file) {
    query = fs.readFileSync(path.resolve(file), 'utf8');
  }
  if (!query) {
    console.error('Missing SQL. Use --sql or --file.');
    process.exit(1);
  }

  const connection = await mysql.createConnection({
    host,
    port,
    user,
    password,
    database,
    multipleStatements: true,
    charset: 'utf8mb4'
  });

  try {
    const [result] = await connection.query(query);
    if (Array.isArray(result)) {
      console.log(JSON.stringify(result, null, 2));
    } else {
      console.log(JSON.stringify({ affectedRows: result.affectedRows, insertId: result.insertId, warningStatus: result.warningStatus }, null, 2));
    }
  } finally {
    await connection.end();
  }
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : String(err));
  process.exit(1);
});
