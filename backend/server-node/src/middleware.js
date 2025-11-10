// src/db/middleware.js
const { verifyToken, getJwtSecret } = require('./jwt');
const { getCookie } = require('./utils/cookie');

function extractToken(req) {
  const cookieName = process.env.COOKIE_NAME || 'token';
  const c = getCookie(req, cookieName);
  if (c) return c;

  const h = req.headers?.authorization || req.headers?.Authorization;
  if (h && typeof h === 'string') {
    const m = h.match(/^Bearer\s+(.+)$/i);
    if (m) return m[1];
  }
  return null;
}

function createRequireAuth(secretFromApp) {
  return (req, res, next) => {
    try {
      const token = extractToken(req);
      if (!token) return res.status(401).json({ ok: false, error: 'Unauthorized' });
      const payload = verifyToken(token, secretFromApp || getJwtSecret());
      req.auth = payload; // { user_id, type, ... }
      return next();
    } catch {
      return res.status(401).json({ ok: false, error: 'Unauthorized' });
    }
  };
}

// 기본 requireAuth (env 기반)
function requireAuth(req, res, next) {
  try {
    const token = extractToken(req);
    if (!token) return res.status(401).json({ ok: false, error: 'Unauthorized' });
    const payload = verifyToken(token, getJwtSecret());
    req.auth = payload;
    return next();
  } catch {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }
}

module.exports = { requireAuth, createRequireAuth };
