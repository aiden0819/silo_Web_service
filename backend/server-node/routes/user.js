const express = require('express');
const UserService = require('../src/db/service/user');
const router = express.Router();

function createUserRouter(verifyAuthPayload) {
    const userService = new UserService();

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

	// GET /:username (basic user info)
	router.get('/:userId', async (req, res) => {
		const { userId } = req.params;
		const user = await userService.findUserByUserId(userId);
		if (!user) {
			return res.status(404).json({ ok: false, error: 'user not found' });
		}
		return res.json({ ok:true, user: { user_id: user.user_id, type: user.type, data: user.data ?? null } });
	});

	return router;
}

module.exports = { createUserRouter };


