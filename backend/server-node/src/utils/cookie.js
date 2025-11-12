// src/utils/cookie.js

function serializeCookie(name, value, options = {}) {
  const parts = [`${encodeURIComponent(name)}=${encodeURIComponent(value)}`];

  if (options.maxAge != null) parts.push(`Max-Age=${Math.floor(options.maxAge)}`);
  if (options.domain) parts.push(`Domain=${options.domain}`);
  if (options.path) parts.push(`Path=${options.path}`);
  if (options.expires) parts.push(`Expires=${options.expires.toUTCString()}`);
  if (options.httpOnly) parts.push('HttpOnly');
  if (options.secure) parts.push('Secure');
  // sameSite: 'Lax' | 'Strict' | 'None'
  if (options.sameSite) parts.push(`SameSite=${options.sameSite}`);

  return parts.join('; ');
}

function setCookie(res, name, value, opts = {}) {
  // 기본값: 프로덕션이면 secure, 동일 사이트 Lax
  const defaults = {
    path: '/',
    httpOnly: true,
    sameSite: 'Lax',
    secure: process.env.NODE_ENV === 'production',
  };
  const cookieStr = serializeCookie(name, value, { ...defaults, ...opts });

  // 여러 번 호출될 수 있으니 append 방식으로 처리
  const prev = res.getHeader('Set-Cookie');
  if (!prev) {
    res.setHeader('Set-Cookie', cookieStr);
  } else if (Array.isArray(prev)) {
    res.setHeader('Set-Cookie', prev.concat(cookieStr));
  } else {
    res.setHeader('Set-Cookie', [prev, cookieStr]);
  }
  return cookieStr;
}

function clearCookie(res, name, opts = {}) {
  return setCookie(res, name, '', {
    ...opts,
    maxAge: 0,
    expires: new Date(0),
  });
}

function parseCookieHeader(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  const pairs = cookieHeader.split(';');
  for (const p of pairs) {
    const idx = p.indexOf('=');
    if (idx === -1) continue;
    const k = decodeURIComponent(p.slice(0, idx).trim());
    const v = decodeURIComponent(p.slice(idx + 1).trim());
    if (!(k in out)) out[k] = v;
  }
  return out;
}

function getCookie(req, name) {
  // cookie-parser가 있으면 req.cookies 사용, 없으면 헤더 파싱
  if (req && req.cookies && name in req.cookies) return req.cookies[name];
  const parsed = parseCookieHeader(req?.headers?.cookie || '');
  return parsed[name];
}

module.exports = {
  setCookie,
  clearCookie,
  getCookie,
};
