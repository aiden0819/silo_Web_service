// src/db/dto/signup.js
const bcrypt = require('bcryptjs');
const { UserService } = require('../service');
const UserMapService = require('../service/user_map');

async function createSignupDto(formData) {
    const {
        userId,
        password,
        user_name,
        phone,
        birth,
        gender,
        email,
        type,

        // ✅ 보호자일 때 사용할 환자 정보
        patient_name,
        patient_birth,
        patient_phone,
    } = formData;

    if (!userId || !password) {
        const e = new Error('username and password required');
        e.code = 'BAD_REQUEST';
        throw e;
    }

    const userService = new UserService();

    // 아이디 중복 체크
    const existed = await userService.findUserByUserId(userId);
    if (existed) {
        const e = new Error('username already exists');
        e.code = 'USER_EXISTS';
        throw e;
    }

    const hashed = await bcrypt.hash(password, 10);

    // 1) 기본 User 생성
    const newUser = await userService.createUser({
        user_id: userId,
        password: hashed,
        type: type || 'patient',
        data: {
            user_name: user_name || null,
            phone: phone || null,
            birth: birth || null,
            gender: gender || null,
            email: email || null
        }
    });

    // 2) 보호자인 경우: 환자 실명+생년월일+휴대폰으로 patient 찾기
    if (newUser.type === 'caregiver') {
        if (!patient_name || !patient_birth || !patient_phone) {
            const e = new Error('patient_name, patient_birth, patient_phone required');
            e.code = 'PATIENT_NOT_FOUND';
            throw e;
        }

        const patient = await userService.findPatientByInfo({
            user_name: patient_name,
            birth: patient_birth,
            phone: patient_phone
        });

        if (!patient) {
            const e = new Error('target patient not found');
            e.code = 'PATIENT_NOT_FOUND';
            throw e;
        }

        const userMapService = new UserMapService();
        await userMapService.createUserMap({
            patient,
            otherUser: newUser,
            relation: 'caregiver',
            extraData: {},
        });
    }

    return {
        id: newUser.id,
        user_id: newUser.user_id,
        type: newUser.type,
        data: newUser.data,
        created_at: newUser.created_at
    };
}

module.exports = {
    createSignupDto
};
