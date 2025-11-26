// routes/auth.js
require('dotenv').config();
const express = require('express');
const { getJwtSecret, signToken } = require('../src/jwt');
const { setCookie } = require('../src/utils/cookie');
const { getLoginDtoByUserId, getLogoutDto } = require('../src/db/dto/login');
const { createSignupDto } = require('../src/db/dto/signup');

const router = express.Router();

// 쿠키 삭제 함수
function clearCookie(res, name, options = {}) {
	let cookieStr = `${name}=; Max-Age=0`;
	if (options.path) cookieStr += `; Path=${options.path}`;
	res.appendHeader = res.appendHeader || function(header, value) {
		const prev = this.getHeader(header);
		if (prev) {
			this.setHeader(header, Array.isArray(prev) ? prev.concat(value) : [prev, value]);
		} else {
			this.setHeader(header, value);
		}
	};
	res.appendHeader('Set-Cookie', cookieStr);
}

function createAuthRouter(jwtSecret, requireAuth) {
	// POST /signup
	router.post('/signup', async (req, res) => {
		const {
			userId,
			password,
			type,                  // 'patient' | 'caregiver' | 'therapist'
			user_name,
			phone,
			birth,
			gender,
			email,

			// ✅ 보호자인 경우에만 사용: 환자 정보
			patient_name,
			patient_birth,
			patient_phone,
		} = req.body;

		if (!userId || !password) {
			return res.status(400).json({ ok: false, error: 'username and password required' });
		}

		try {
			const user = await createSignupDto({
				userId,
				password,
				type,
				user_name,
				phone,
				birth,
				gender,
				email,
				patient_name,
				patient_birth,
				patient_phone,
			});

			return res.json({ ok: true, user });
		} catch (err) {
			if (err && (err.code === 'USER_EXISTS' || /duplicate key/.test(String(err.message)))) {
				return res.status(409).json({ ok: false, error: 'username already exists' });
			}
			if (err && err.code === 'PATIENT_NOT_FOUND') {
				return res.status(400).json({ ok: false, error: 'target patient not found' });
			}

			console.error('[signup] error:', err);
			return res.status(500).json({ ok: false, error: err.message });
		}
	});

	// POST /login
	router.post('/login', async (req, res) => {
		const { userId, password } = req.body;
		if (!userId || !password) {
			return res.status(400).json({ ok: false, error: 'username and password required' });
		}
		try {
			const result = await getLoginDtoByUserId({ userIdString: userId, password });
			const secret = getJwtSecret(jwtSecret);
			const token = signToken(
				{ user_id: result.user.user_id, type: result.user.type },
				secret,
				{ expiresIn: '1d' }
			);
			setCookie(res, 'token', token, { httpOnly: true, sameSite: 'Lax', path: '/' });
			return res.json({ ok: true, ...result, token });
		} catch (err) {
      console.error('[login] error:', err);
			return res.status(err.status || 500).json({ ok: false, error: err.message });
		}
	});

	// POST /logout
	router.post('/logout', requireAuth, async (req, res) => {
		clearCookie(res, 'token', { path: '/' });
		const result = await getLogoutDto();
		return res.json({ ok: true, ...result });
	});

	return router;
}

module.exports = { createAuthRouter };
