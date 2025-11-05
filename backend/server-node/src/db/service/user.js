const { AppDataSource } = require('../db');

class UserService {
    constructor() {
        this.userRepository = AppDataSource.getRepository('User');
    }

    // 사용자 생성
    async createUser(userData) {
        const user = this.userRepository.create({
            ...userData,
            created_at: new Date(),
            updated_at: new Date()
        });
        return await this.userRepository.save(user);
    }

    // 사용자 ID로 조회
    async findUserById(id) {
        return await this.userRepository.findOne({ where: { id } });
    }

    // 사용자 ID로 조회 (user_id 필드)
    async findUserByUserId(userId) {
        return await this.userRepository.findOne({ where: { user_id: userId } });
    }

    // 모든 사용자 조회
    async findAllUsers() {
        return await this.userRepository.find();
    }

    // 사용자 업데이트
    async updateUser(id, updateData) {
        await this.userRepository.update(id, updateData);
        return await this.findUserById(id);
    }

    // 사용자 삭제
    async deleteUser(id) {
        return await this.userRepository.delete(id);
    }
}

module.exports = UserService;