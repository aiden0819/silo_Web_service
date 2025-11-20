const express = require('express');
const UserService = require('../src/db/service/user');
const UserMapService = require('../src/db/service/user_map');
const router = express.Router();

function createUserRouter(verifyAuthPayload) {
    const userService = new UserService();
    const userMapService = new UserMapService();

    // GET /dupl_check?username=foo
    router.get('/dupl_check', async (req, res) => {
        const userId = (req.query.username || '').trim();
        if (!userId) {
            return res.status(400).json({ ok: false, error: 'username required' });
        }
        try {
            const user = await userService.findUserByUserId(userId);
            return res.json({ ok: true, available: !user });
        } catch (e) {
            console.error('[dupl_check] error:', e);
            return res.status(500).json({ ok: false, error: 'check failed' });
        }
    });

    // 🔹 GET /rooms : 현재 로그인 유저 기준으로 UserMap + roomId 정보
    router.get('/rooms', async (req, res) => {
        const payload = verifyAuthPayload(req);
        if (!payload || !payload.user_id) {
            return res.status(401).json({ ok: false, error: 'unauthorized' });
        }

        const me = await userService.findUserByUserId(payload.user_id);
        if (!me) {
            return res.status(404).json({ ok: false, error: 'user not found' });
        }

        try {
            const mapsWithRooms = await userMapService.ensureRoomIdsForUser(me.id);
            const rooms = mapsWithRooms.map((map) => {
                const isUser1 = map.user1_id === me.id;
                const peer = isUser1 ? map.user2 : map.user1;

                return {
                    roomId: map.data?.roomId || null,
                    relation: map.relation,
                    peer: peer
                        ? {
                            id: peer.id,
                            user_id: peer.user_id,
                            type: peer.type,
                            data: peer.data ?? null
                        }
                        : null
                };
            });

            return res.json({ ok: true, rooms });
        } catch (e) {
            console.error('[GET /rooms] error:', e);
            return res.status(500).json({ ok: false, error: 'internal error' });
        }
    });

    // GET /me
    router.get('/me', async (req, res) => {
        const payload = verifyAuthPayload(req);
        if (!payload || !payload.user_id) {
            return res.json({ ok: true, authenticated: false });
        }
        const user = await userService.findUserByUserId(payload.user_id);
        if (!user) {
            return res.json({ ok: true, authenticated: false });
        }
        return res.json({
            ok: true,
            authenticated: true,
            user: { user_id: user.user_id, type: user.type, data: user.data ?? null }
        });
    });

    // GET /:userId (basic user info)
    router.get('/:userId', async (req, res) => {
        const { userId } = req.params;
        const user = await userService.findUserByUserId(userId);
        if (!user) {
            return res.status(404).json({ ok: false, error: 'user not found' });
        }
        return res.json({ ok: true, user: { user_id: user.user_id, type: user.type, data: user.data ?? null } });
    });

    return router;
}

module.exports = { createUserRouter };
