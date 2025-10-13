const { AppDataSource } = require('../db');

class ProgressLogService {
    constructor() {
        this.progressLogRepository = AppDataSource.getRepository('ProgressLog');
    }

    // 진행 로그 생성
    async createProgressLog(userId, startedAt, type, data = null) {
        const progressLog = this.progressLogRepository.create({
            user_id: userId,
            started_at: startedAt,
            type,
            data
        });
        return await this.progressLogRepository.save(progressLog);
    }

    // 사용자의 진행 로그 조회
    async findProgressLogsByUserId(userId) {
        return await this.progressLogRepository.find({
            where: { user_id: userId },
            relations: ['user'],
            order: { started_at: 'DESC' }
        });
    }
}

module.exports = ProgressLogService;


