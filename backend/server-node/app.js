require('dotenv').config();

const http = require('http');
const express = require('express');
const path = require('path');
const cors = require('cors');

const { setupWebrtcSocket } = require('./src/webrtc/socket');
const { verifyToken } = require('./src/jwt');
const { createRequireAuth } = require('./src/middleware');

const { createAuthRouter } = require('./routes/auth');
const { createUserRouter } = require('./routes/user');
const { createTokenRouter } = require('./routes/token');
const { createCallRouter } = require('./routes/call');

const { initializeDatabase, checkDatabaseConnection } = require('./src/db/db');

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET;

// --------------------------------------------------
// ✅ Cookie 파서 (직접 구현)
// --------------------------------------------------
function parseCookies(req, res, next) {
  const cookieHeader = req.headers.cookie;
  req.cookies = {};
  if (cookieHeader) {
    const cookies = cookieHeader.split(';');
    cookies.forEach(cookie => {
      const [name, ...rest] = cookie.trim().split('=');
      const value = rest.join('=');
      req.cookies[name] = decodeURIComponent(value);
    });
  }
  next();
}

// --------------------------------------------------
// ✅ CORS 설정
// --------------------------------------------------
const FRONT_ORIGIN = process.env.FRONT_ORIGIN || 'http://localhost:5173';

const corsOptions = {
  origin: FRONT_ORIGIN,    // 프론트엔드 주소
  credentials: true,        // 쿠키 허용
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Origin', 'X-Requested-With', 'Content-Type', 'Accept', 'Authorization'],
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions)); // Preflight

// --------------------------------------------------
// Middleware
// --------------------------------------------------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(parseCookies);

// 정적 파일 서비스
app.use(express.static(path.join(__dirname, 'public')));

// --------------------------------------------------
// Router 설정
// --------------------------------------------------
const requireAuth = createRequireAuth(JWT_SECRET);

app.use('/api', createAuthRouter(JWT_SECRET, requireAuth));
app.use('/api', createUserRouter((req) => {
  const token = req.cookies && req.cookies.token;
  if (!token) return null;
  try {
    return verifyToken(token, JWT_SECRET);
  } catch (e) {
    return null;
  }
}));

app.use('/api', createTokenRouter(JWT_SECRET));
app.use('/api', createCallRouter(requireAuth));

// --------------------------------------------------
// 보호된 홈(index.html) 라우팅
// --------------------------------------------------
app.get(['/', '/home'], async (req, res) => {
  const token = req.cookies && req.cookies.token;
  let payload = null;

  if (token) {
    try {
      payload = verifyToken(token, JWT_SECRET);
    } catch (_) {}
  }

  if (!payload || !payload.user_id) {
    return res.redirect("/login.html");
  }

  const UserService = require('./src/db/service/user');
  const userService = new UserService();

  try {
    const user = await userService.findUserByUserId(payload.user_id);
    if (!user) return res.redirect('/login.html');
  } catch (e) {
    return res.redirect("/login.html");
  }

  return res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// --------------------------------------------------
// 서버 시작 + DB 초기화
// --------------------------------------------------
async function startServer() {
  try {
    console.log('[Server] Initializing database connection...');
    await initializeDatabase();

    const dbStatus = await checkDatabaseConnection();
    if (!dbStatus.connected) {
      console.error('[Server] Database connection check failed:', dbStatus.error);
      process.exit(1);
    }
    console.log('[Server] Database connection verified');

    // WebRTC SocketIO 적용
    setupWebrtcSocket(server);

    server.listen(PORT, () => {
      console.log(`[Server] Server is running on http://localhost:${PORT}`);
      console.log(`[Server] Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`[Server] CORS allowed origin: ${FRONT_ORIGIN}`);
    });

  } catch (error) {
    console.error('[Server] Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
