require('dotenv').config();
const http = require('http');
const { setupWebrtcSocket } = require('./src/webrtc/socket');
const express = require('express');
const path = require('path');
const { verifyToken, getJwtSecret, signToken } = require('./src/jwt');
const { createRequireAuth } = require('./src/middleware');
const { createAuthRouter } = require('./routes/auth');
const { createUserRouter } = require('./routes/user');
const { initializeDatabase, checkDatabaseConnection } = require('./src/db/db');

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 3000;

const JWT_SECRET = process.env.JWT_SECRET;

// 쿠키 파싱 미들웨어 (직접 구현)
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


// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(parseCookies);

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));


// Routers
const requireAuth = createRequireAuth(JWT_SECRET);
app.use('/api', createAuthRouter( JWT_SECRET, requireAuth));
app.use('/api', createUserRouter((req) => {
	const token = req.cookies && req.cookies.token;
	if (!token) return null;
	try {
		return verifyToken(token, JWT_SECRET);
	} catch (e) {
		return null;
	}
}));

// Token routes
const { createTokenRouter } = require('./routes/token');
app.use('/api', createTokenRouter(JWT_SECRET));
// Call routes
const { createCallRouter } = require('./routes/call');
app.use('/api', createCallRouter(requireAuth));



// Protected file route for index.html
app.get(['/', '/home'], async (req, res) => {
  const token = req.cookies && req.cookies.token;
  let payload = null;
  if (token) {
    try { payload = verifyToken(token, JWT_SECRET); } catch (_) {}
  }
  if (!payload || !payload.user_id) {
    return res.redirect('/login.html');
  }
  const UserService = require('./src/db/service/user');
  const userService = new UserService();
  try {
  const user = await userService.findUserByUserId(payload.user_id);
  if (!user) return res.redirect('/login.html');
  } catch (e) {
    return res.redirect('/login.html');
  }
  return res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// 데이터베이스 초기화 및 서버 시작
async function startServer() {
    try {
        // 데이터베이스 초기화 및 스키마 체크/생성
        console.log('[Server] Initializing database connection...');
        await initializeDatabase();
        
        // 데이터베이스 연결 상태 확인
        const dbStatus = await checkDatabaseConnection();
        if (!dbStatus.connected) {
            console.error('[Server] Database connection check failed:', dbStatus.error);
            process.exit(1);
        }
        console.log('[Server] Database connection verified');
        
        // Express 서버 시작
        // Express + Socket.IO 서버 시작
      setupWebrtcSocket(server);

      server.listen(PORT, () => {
        console.log(`[Server] Server is running on http://localhost:${PORT}`);
        console.log(`[Server] Environment: ${process.env.NODE_ENV || 'development'}`);
      });

    } catch (error) {
        console.error('[Server] Failed to start server:', error);
        process.exit(1);
    }
}

// 서버 시작
startServer();
