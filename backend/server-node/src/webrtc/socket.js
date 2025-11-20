// src/webrtc/socket.js
const { Server } = require('socket.io');
const { verifyToken, getJwtSecret } = require('../jwt');
const { getCookie } = require('../utils/cookie');
const UserService = require('../db/service/user');

/**
 * HTTP 서버에 Socket.IO를 붙이고,
 * WebRTC용 시그널링 이벤트들을 설정한다.
 *
 * app.js 에서:
 *   const { setupWebrtcSocket } = require('./src/webrtc/socket');
 *   setupWebrtcSocket(server);
 */
function setupWebrtcSocket(server) {
    const io = new Server(server, {
        cors: {
            origin: '*',         // 필요시 프론트 도메인으로 제한 가능
            methods: ['GET', 'POST'],
        },
    });

    /**
     * 소켓 연결 시 JWT 기반 인증
     * - handshake.auth.token 에서 먼저 찾고,
     * - 없으면 cookie header에서 'token' 쿠키 검색
     */
    io.use(async (socket, next) => {
        try {
            let token = socket.handshake.auth && socket.handshake.auth.token;
            if (!token) {
                const cookieHeader = socket.handshake.headers.cookie || '';
                const fakeReq = { headers: { cookie: cookieHeader }, cookies: {} };
                token = getCookie(fakeReq, process.env.COOKIE_NAME || 'token');
            }

            if (!token) {
                return next(new Error('Unauthorized'));
            }

            const payload = verifyToken(token, getJwtSecret());
            if (!payload || !payload.user_id) {
                return next(new Error('Invalid token'));
            }

            const userService = new UserService();
            const user = await userService.findUserByUserId(payload.user_id);
            if (!user) {
                return next(new Error('User not found'));
            }

            // 소켓 객체에 유저 정보 저장
            socket.user = {
                user_id: user.user_id,
                type: user.type,
                id: user.id,  // DB PK
            };

            console.log('[socket.io] authenticated:', socket.id, socket.user);
            return next();
        } catch (e) {
            console.error('[socket.io auth error]', e);
            return next(new Error('Unauthorized'));
        }
    });

    io.on('connection', (socket) => {
        console.log('[socket.io] connected:', socket.id, 'user:', socket.user);

        /**
         * 클라이언트에서 방 입장
         * payload: { roomId }
         * - roomId 는 user_map.data.roomId (예: 'usermap-3')
         */
        socket.on('join-room', ({ roomId }) => {
            if (!roomId) return;

            socket.join(roomId);
            console.log(`[socket.io] user ${socket.user.user_id} joined room ${roomId}`);

            // 같은 방의 다른 사람들에게 알림
            socket.to(roomId).emit('user-joined', {
                socketId: socket.id,
                user_id: socket.user.user_id,
                type: socket.user.type,
            });
        });

        /**
         * WebRTC 시그널(offer, answer, icecandidate 등)을 같은 방의 다른 참가자에게 전달
         * payload: { roomId, data }
         */
        socket.on('signal', ({ roomId, data }) => {
            if (!roomId || !data) return;

            // 같은 room의 다른 사람들에게 전달
            socket.to(roomId).emit('signal', {
                from: socket.id,
                user_id: socket.user?.user_id,
                data,
            });
        });

        /**
         * 방 나가기
         */
        socket.on('leave-room', ({ roomId }) => {
            if (!roomId) return;
            socket.leave(roomId);
            console.log(`[socket.io] user ${socket.user.user_id} left room ${roomId}`);

            socket.to(roomId).emit('user-left', {
                socketId: socket.id,
                user_id: socket.user?.user_id,
            });
        });

        socket.on('disconnect', () => {
            console.log('[socket.io] disconnected:', socket.id, 'user:', socket.user);
        });
    });

    return io;
}

module.exports = { setupWebrtcSocket };
