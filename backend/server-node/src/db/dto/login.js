const { UserService } = require('../service');
const bcrypt = require('bcryptjs');

async function getLoginDtoByUserId({ userIdString, password }) {
    const userService = new UserService();
    const user = await userService.findUserByUserId(userIdString);
    if (!user) {
        const error = new Error('User not found');
        error.status = 404;
        throw error;
    }

    let isValid = false;
    try {
        if (user.password && user.password.startsWith('$2')) {
            isValid = await bcrypt.compare(password, user.password);
        } else {
            isValid = user.password === password;
        }
    } catch (_) {
        isValid = false;
    }

    if (!isValid) {
        const error = new Error('Invalid credentials');
        error.status = 401;
        console.error('[login_dto] Invalid credentials for user:', userIdString);
        throw error;
    }

    return {
        user: {
            user_id: user.user_id,
            type: user.type,
            data: user.data ?? null
        },
        authenticated: true
    };
}

async function getLogoutDto() {
    return {
        message: 'Logout successful',
        authenticated: false
    };
}

module.exports = {
    getLoginDtoByUserId,
    getLogoutDto
};