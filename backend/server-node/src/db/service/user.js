// src/db/service/user.js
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

    // PK(id)로 조회
    async findUserById(id) {
        return await this.userRepository.findOne({ where: { id } });
    }

    // user_id 필드로 조회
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

    /**
     * 보호자 회원가입 시, 환자 매칭용
     * - type = 'patient'
     * - data.user_name / data.birth / data.phone 이 모두 일치하는 유저 찾기
     */
    async findPatientByInfo({ user_name, birth, phone }) {
        // ✅ alias를 'user'가 아니라 'u'로 사용 (USER 예약어 피하기)
        const qb = this.userRepository.createQueryBuilder('u');

        qb.where('u.type = :type', { type: 'patient' });

        if (user_name) {
            qb.andWhere("u.data->>'user_name' = :user_name", { user_name });
        }
        if (birth) {
            qb.andWhere("u.data->>'birth' = :birth", { birth });
        }
        if (phone) {
            qb.andWhere("u.data->>'phone' = :phone", { phone });
        }

        // 첫 번째 매칭 유저만 사용
        return await qb.getOne();
    }
}

module.exports = UserService;
