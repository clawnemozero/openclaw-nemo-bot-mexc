---
name: mysql-client
description: Run MySQL queries and initialize schemas from the OpenClaw workspace using a Node.js client script. Use when the user asks to inspect, create, seed, migrate, or repair a MySQL database, especially when a local mysql/mariadb CLI is unavailable.
---

# MySQL Client

## Use this skill when
- The user wants SQL executed against a MySQL database.
- You need to create tables, seed data, run migrations, or inspect rows.
- The host does not have `mysql`/`mariadb` CLI installed.

## Workflow
1. Collect connection settings: host, port, user, password, database.
2. Decide whether the task is read-only (`SELECT`) or write/migration (`CREATE`, `INSERT`, `UPDATE`, `DELETE`).
3. Prefer a single multi-statement script for setup or seed work.
4. Use the bundled Node script to run the SQL.
5. Confirm the affected tables/rows.

## Safety
- Ask before destructive SQL unless the user explicitly requested it.
- For production data, prefer a transaction where possible.
- Never expose secrets in logs or chat.

## Helper script
Use `scripts/mysql-query.js`.

Examples:
- Read query:
  `node scripts/mysql-query.js --host HOST --port 3306 --user USER --password PASS --database DB --sql "SELECT 1"`
- Run file:
  `node scripts/mysql-query.js --host HOST --user USER --password PASS --database DB --file schema.sql`

## Notes
- The script prints JSON for result sets and a short status for non-SELECT statements.
- If `mysql2` is missing, install it in the workspace or project before running the script.
