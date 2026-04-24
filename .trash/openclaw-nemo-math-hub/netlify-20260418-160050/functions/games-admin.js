const { getPool, json, verifyToken } = require('./_shared');

exports.handler = async (event) => {
  if (!verifyToken(event)) return json(401, { ok: false, error: 'Unauthorized' });

  const db = getPool();
  const method = event.httpMethod;
  const raw = event.body ? JSON.parse(event.body) : {};

  if (method === 'POST') {
    const payload = {
      id: (raw.id || '').trim() || `game-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
      title: (raw.title || '').trim(),
      emoji: (raw.emoji || '🎮').trim(),
      short: (raw.short || '').trim(),
      description: (raw.description || '').trim(),
      link: (raw.link || '').trim(),
      image: (raw.image || '').trim(),
      status: (raw.status || 'Game').trim(),
      accent: (raw.accent || '#4f8cff').trim(),
      featured: raw.featured ? true : false
    };

    if (!payload.title || !payload.description || !payload.link || !payload.image) {
      return json(422, { ok: false, error: 'Missing required fields' });
    }

    await db.query(
      'INSERT INTO games (id, title, emoji, short_desc, description, link, image, status, accent, featured) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)',
      [payload.id, payload.title, payload.emoji, payload.short, payload.description, payload.link, payload.image, payload.status, payload.accent, payload.featured]
    );
    return json(200, { ok: true, id: payload.id });
  }

  if (method === 'PUT') {
    const payload = {
      id: (raw.id || '').trim(),
      title: (raw.title || '').trim(),
      emoji: (raw.emoji || '🎮').trim(),
      short: (raw.short || '').trim(),
      description: (raw.description || '').trim(),
      link: (raw.link || '').trim(),
      image: (raw.image || '').trim(),
      status: (raw.status || 'Game').trim(),
      accent: (raw.accent || '#4f8cff').trim(),
      featured: raw.featured ? true : false
    };

    if (!payload.id) return json(422, { ok: false, error: 'Missing id' });
    await db.query(
      'UPDATE games SET title=$1, emoji=$2, short_desc=$3, description=$4, link=$5, image=$6, status=$7, accent=$8, featured=$9 WHERE id=$10',
      [payload.title, payload.emoji, payload.short, payload.description, payload.link, payload.image, payload.status, payload.accent, payload.featured, payload.id]
    );
    return json(200, { ok: true });
  }

  if (method === 'DELETE') {
    const id = (raw.id || '').trim();
    if (!id) return json(422, { ok: false, error: 'Missing id' });
    await db.query('DELETE FROM games WHERE id=$1', [id]);
    return json(200, { ok: true });
  }

  return json(405, { ok: false, error: 'Method not allowed' });
};
