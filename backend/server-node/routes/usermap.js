// routes/usermap.js
const express = require('express');
const UserService = require('../src/db/service/user');
const UserMapService = require('../src/db/service/user_map');

function createUserMapRouter(requireAuth) {
  const router = express.Router();
  const userService = new UserService();
  const userMapService = new UserMapService();

  // 공통: UserMap -> DTO 변환
  function toUserMapDto(map, meId) {
    const isUser1 = map.user1_id === meId;
    const peer = isUser1 ? map.user2 : map.user1;

    return {
      id: map.id,
      relation: map.relation,
      peer: peer
        ? {
            id: peer.id,
            user_id: peer.user_id,
            type: peer.type,
            data: peer.data ?? null,
          }
        : null,
    };
  }

  /**
   * 보호자/치료사가 환자와 연결
   * POST /api/usermap/link-patient
   * body: { patient_name, patient_birth, patient_phone }
   */
  router.post('/usermap/link-patient', requireAuth, async (req, res) => {
    try {
      const auth = req.auth;
      if (!auth || !auth.user_id) {
        return res.status(401).json({ ok: false, error: 'unauthorized' });
      }

      const me = await userService.findUserByUserId(auth.user_id);
      if (!me) {
        return res.status(404).json({ ok: false, error: 'user not found' });
      }

      // 보호자/치료사만 사용할 수 있게 제한 (원하면 풀어도 됨)
      if (!['caregiver', 'therapist'].includes(me.type)) {
        return res.status(403).json({ ok: false, error: 'only caregiver/therapist can link patient' });
      }

      const { patient_name, patient_birth, patient_phone } = req.body || {};
      if (!patient_name || !patient_birth || !patient_phone) {
        return res.status(400).json({
          ok: false,
          error: 'patient_name, patient_birth, patient_phone required',
        });
      }

      const patient = await userService.findPatientByInfo({
        user_name: patient_name,
        birth: patient_birth,
        phone: patient_phone,
      });

      if (!patient) {
        return res.status(404).json({ ok: false, error: 'patient not found' });
      }

      if (patient.id === me.id) {
        return res.status(400).json({ ok: false, error: 'cannot link to self' });
      }

      const relation = me.type === 'therapist' ? 'therapist' : 'caregiver';

      const map = await userMapService.createUserMap({
        patient,
        otherUser: me,
        relation,
        extraData: {},
      });

      return res.json({
        ok: true,
        user_map: toUserMapDto(map, me.id),
      });
    } catch (e) {
      console.error('[POST /usermap/link-patient] error:', e);
      return res.status(500).json({ ok: false, error: 'internal error' });
    }
  });

  /**
   * 환자가 보호자와 연결
   * POST /api/usermap/link-caregiver
   * body: { caregiver_name, caregiver_birth, caregiver_phone }
   */
  router.post('/usermap/link-caregiver', requireAuth, async (req, res) => {
    try {
      const auth = req.auth;
      if (!auth || !auth.user_id) {
        return res.status(401).json({ ok: false, error: 'unauthorized' });
      }

      const me = await userService.findUserByUserId(auth.user_id);
      if (!me) {
        return res.status(404).json({ ok: false, error: 'user not found' });
      }

      if (me.type !== 'patient') {
        return res.status(403).json({ ok: false, error: 'only patient can link caregiver' });
      }

      const { caregiver_name, caregiver_birth, caregiver_phone } = req.body || {};
      if (!caregiver_name || !caregiver_birth || !caregiver_phone) {
        return res.status(400).json({
          ok: false,
          error: 'caregiver_name, caregiver_birth, caregiver_phone required',
        });
      }

      const caregiver = await userService.findCaregiverByInfo({
        user_name: caregiver_name,
        birth: caregiver_birth,
        phone: caregiver_phone,
      });

      if (!caregiver) {
        return res.status(404).json({ ok: false, error: 'caregiver not found' });
      }

      if (caregiver.id === me.id) {
        return res.status(400).json({ ok: false, error: 'cannot link to self' });
      }

      const relation = 'caregiver';

      const map = await userMapService.createUserMap({
        patient: me,
        otherUser: caregiver,
        relation,
        extraData: {},
      });

      return res.json({
        ok: true,
        user_map: toUserMapDto(map, me.id),
      });
    } catch (e) {
      console.error('[POST /usermap/link-caregiver] error:', e);
      return res.status(500).json({ ok: false, error: 'internal error' });
    }
  });

  return router;
}

module.exports = { createUserMapRouter };
