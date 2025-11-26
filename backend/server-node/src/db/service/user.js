// src/db/service/user.js
const { AppDataSource } = require('../db');

class UserService {
  constructor() {
    this.userRepository = AppDataSource.getRepository('User');
  }

  async createUser(userData) {
    const user = this.userRepository.create({
      ...userData,
      created_at: new Date(),
      updated_at: new Date(),
    });
    return await this.userRepository.save(user);
  }

  async findUserById(id) {
    return await this.userRepository.findOne({ where: { id } });
  }

  async findUserByUserId(userId) {
    return await this.userRepository.findOne({ where: { user_id: userId } });
  }

  async findAllUsers() {
    return await this.userRepository.find();
  }

  async updateUser(id, updateData) {
    await this.userRepository.update(id, updateData);
    return await this.findUserById(id);
  }

  async deleteUser(id) {
    return await this.userRepository.delete(id);
  }

  /**
   * 환자 찾기
   * - type = 'patient'
   * - data.user_name / data.birth / data.phone 기준
   */
  async findPatientByInfo({ user_name, birth, phone }) {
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

    return await qb.getOne();
  }

  /**
   * 보호자 찾기
   * - type = 'caregiver'
   * - data.user_name / data.birth / data.phone 기준
   */
  async findCaregiverByInfo({ user_name, birth, phone }) {
    const qb = this.userRepository.createQueryBuilder('u');

    qb.where('u.type = :type', { type: 'caregiver' });

    if (user_name) {
      qb.andWhere("u.data->>'user_name' = :user_name", { user_name });
    }
    if (birth) {
      qb.andWhere("u.data->>'birth' = :birth", { birth });
    }
    if (phone) {
      qb.andWhere("u.data->>'phone' = :phone", { phone });
    }

    return await qb.getOne();
  }
}

module.exports = UserService;
