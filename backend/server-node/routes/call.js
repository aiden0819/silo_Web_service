// routes/call.js
const express = require('express');
const {
    getWebrtcRoomsDto,
    getWebrtcDefaultRoomDto,
} = require('../src/db/dto/webrtc');

/**
 * requireAuth: src/middleware.js 의 createRequireAuth 로부터 전달되는 미들웨어
 */
function createCallRouter(requireAuth) {
    const router = express.Router();

    /**
     * GET /api/call/rooms
     * - 현재 로그인한 유저 기준으로 참여 가능한 모든 화상통화 room 목록 조회
     * - 반환: { ok, user, rooms }
     */
    router.get('/call/rooms', requireAuth, async (req, res) => {
        try {
            // requireAuth에서 넣어준 payload: { user_id, type, ... }
            const payload = req.auth;
            if (!payload || !payload.user_id) {
                return res.status(401).json({ ok: false, error: 'unauthorized' });
            }

            const dto = await getWebrtcRoomsDto(payload.user_id);
            return res.json({ ok: true, ...dto });
        } catch (e) {
            console.error('[GET /call/rooms] error:', e);
            return res.status(e.status || 500).json({ ok: false, error: e.message });
        }
    });

    /**
     * GET /api/call/default-room
     * - 기본으로 입장할 1개의 방만 필요할 때 사용
     * - 예: 환자/보호자 1:1 구조라면 첫 번째 방만 쓰면 됨
     * - 반환: { ok, user, room }
     */
    router.get('/call/default-room', requireAuth, async (req, res) => {
        try {
            const payload = req.auth;
            if (!payload || !payload.user_id) {
                return res.status(401).json({ ok: false, error: 'unauthorized' });
            }

            const dto = await getWebrtcDefaultRoomDto(payload.user_id);
            return res.json({ ok: true, ...dto });
        } catch (e) {
            console.error('[GET /call/default-room] error:', e);
            return res.status(e.status || 500).json({ ok: false, error: e.message });
        }
    });

    return router;
}

module.exports = { createCallRouter };
