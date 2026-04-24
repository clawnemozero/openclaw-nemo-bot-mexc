const crypto = require('crypto');

function base64url(input) {
  return Buffer.from(input).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function sign(payload, secret) {
  return crypto.createHmac('sha256', secret).update(payload).digest('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function issueToken(secret, ttlSeconds) {
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    sub: 'admin',
    iat: now,
    exp: now + ttlSeconds,
    nonce: crypto.randomBytes(12).toString('hex')
  };
  const encoded = base64url(JSON.stringify(payload));
  return `${encoded}.${sign(encoded, secret)}`;
}

exports.handler = async (event) => {
  const method = event.httpMethod;
  const secret = process.env.ADMIN_SECRET;
  const adminUser = process.env.ADMIN_USER || 'admin';
  const adminPass = process.env.ADMIN_PASS || 'Ca21042021';
  const ttlSeconds = Number(process.env.ADMIN_TTL_SECONDS || 1800);

  if (!secret) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
      body: JSON.stringify({ ok: false, error: 'Missing ADMIN_SECRET' })
    };
  }

  if (method === 'POST') {
    const raw = event.body ? JSON.parse(event.body) : {};
    const username = String(raw.username || '').trim();
    const password = String(raw.password || '');

    if (username === adminUser && password === adminPass) {
      const token = issueToken(secret, ttlSeconds);
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
        body: JSON.stringify({ ok: true, token, expiresIn: ttlSeconds })
      };
    }

    return {
      statusCode: 401,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
      body: JSON.stringify({ ok: false, error: 'Invalid credentials' })
    };
  }

  return {
    statusCode: 405,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    body: JSON.stringify({ ok: false, error: 'Method not allowed' })
  };
};
