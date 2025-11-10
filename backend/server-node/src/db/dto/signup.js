const bcrypt = require('bcryptjs');
const { UserService } = require('../service');

async function createSignupDto(username, password) {
    const userService = new UserService();
    const existed = await userService.findUserByUserId(username);
    if (existed) {
        const e = new Error('username already exists');
        e.code = 'USER_EXISTS';
        throw e;
    }

    const hashed = await bcrypt.hash(password, 10);
    const newUser = await userService.createUser({
        user_id: username,
        password: hashed,
        type: 'patient',
        data: null,
        
    });

    return newUser
}

module.exports = {
    createSignupDto
};