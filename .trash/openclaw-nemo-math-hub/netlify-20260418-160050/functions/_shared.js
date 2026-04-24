const crypto = require('crypto');
const { Pool } = require('pg');

let pool;
function getPool() {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!connectionString) throw new Error('Missing DATABASE_URL');
    pool = new Pool({
      connectionString,
      ssl: { rejectUnauthorized: false },
      max: 5
    });
  }
  return pool;
}

function json(statusCode, payload) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    },
    body: JSON.stringify(payload)
  };
}

function base64url(input) {
  return Buffer.from(input).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function timingSafeEqual(a, b) {
  const aBuf = Buffer.from(String(a));
  const bBuf = Buffer.from(String(b));
  if (aBuf.length !== bBuf.length) return false;
  return crypto.timingSafeEqual(aBuf, bBuf);
}

function verifyToken(event) {
  const authHeader = event.headers.authorization || event.headers.Authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : (event.headers['x-admin-token'] || event.headers['X-Admin-Token'] || '');
  if (!token) return false;
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return false;

  const [payloadPart, sigPart] = token.split('.');
  if (!payloadPart || !sigPart) return false;
  const expected = crypto.createHmac('sha256', secret).update(payloadPart).digest('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  if (!timingSafeEqual(sigPart, expected)) return false;

  try {
    const payload = JSON.parse(Buffer.from(payloadPart, 'base64').toString('utf8'));
    if (!payload || payload.sub !== 'admin') return false;
    if (typeof payload.exp !== 'number' || Math.floor(Date.now() / 1000) > payload.exp) return false;
    return true;
  } catch {
    return false;
  }
}

exports.verifyToken = verifyToken;
exports.json = json;
exports.getPool = getPool;
exports.base64url = base64url;
