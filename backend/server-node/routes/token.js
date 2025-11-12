require('dotenv').config();
const express = require('express');
const { signToken, getJwtSecret } = require('../src/jwt');
const UserService = require('../src/db/service/user');
const { setCookie } = require('../src/utils/cookie');

const router = express.Router();

function createTokenRouter(jwtSecret) {
  router.post('/token', async (req, res) => {
    try {
      const { userId, user_id } = req.body || {};
      const userIdString = (userId || user_id || '').trim();
      if (!userIdString) {
        return res.status(400).json({ ok: false, error: 'userId required' });
      }

      const userService = new UserService();
      const user = await userService.findUserByUserId(userIdString);
      if (!user) {
        return res.status(404).json({ ok: false, error: 'user not found' });
      }

      // JWT payload는 로그인과 동일하게 유지: { user_id, type }
      const secret = getJwtSecret(jwtSecret);
      const token = signToken(
        { user_id: user.user_id, type: user.type },
        secret,
        { expiresIn: '1d' }
      );

      setCookie(res, 'token', token, { httpOnly: true, sameSite: 'Lax', path: '/' });
      return res.json({ ok: true, token, user: { user_id: user.user_id, type: user.type } });
    } catch (e) {
      console.error('DB error in POST /token:', e);
      return res.status(500).json({ ok: false, error: 'token issue failed' });
    }
  });

  return router;
}

module.exports = { createTokenRouter };