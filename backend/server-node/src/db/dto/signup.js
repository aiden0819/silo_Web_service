const bcrypt = require('bcryptjs');
const { UserService } = require('../service');

async function createSignupDto(formData) {
    const {
        userId,
        password,
        user_name,
        phone,
        birth,
        gender,
        email,
        type
    } = formData;

    if (!userId || !password) {
        const e = new Error('username and password required');
        e.code = 'BAD_REQUEST';
        throw e;
    }

    const userService = new UserService();

    const existed = await userService.findUserByUserId(userId);
    if (existed) {
        const e = new Error('username already exists');
        e.code = 'USER_EXISTS';
        throw e;
    }

    const hashed = await bcrypt.hash(password, 10);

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
