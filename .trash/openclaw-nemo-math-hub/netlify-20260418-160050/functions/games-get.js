const { getPool } = require('./_shared');

exports.handler = async function () {
  const db = getPool();
  const { rows } = await db.query('SELECT id, title, emoji, short_desc AS short, description, link, image, status, accent, featured FROM games ORDER BY featured DESC, title ASC');
  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    },
    body: JSON.stringify({ ok: true, games: rows.map((row) => ({ ...row, featured: !!row.featured })) })
  };
};
