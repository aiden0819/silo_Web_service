// src/db/jwt.js
const jwt = require('jsonwebtoken');

function getJwtSecret(override) {
  // auth.js에서 인자 전달도 하고, env에서도 읽을 수 있게
  const secret =
    override ||
    process.env.JWT_SECRET ||
    'js';
  return String(secret);
}

function signToken(payload, secret, options = {}) {
  const s = getJwtSecret(secret);
  const opts = { expiresIn: '1d', ...options };
  return jwt.sign(payload, s, opts);
}

function verifyToken(token, secret) {
  const s = getJwtSecret(secret);
  return jwt.verify(token, s);
}

function decodeToken(token) {
  return jwt.decode(token);
}

module.exports = {
  getJwtSecret,
  signToken,
  verifyToken,
  decodeToken,
};
