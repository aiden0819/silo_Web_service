const { AppDataSource } = require('../db');

class UserWordsMapService {
    constructor() {
        this.userWordsMapRepository = AppDataSource.getRepository('UserWordsMap');
    }

    // 사용자-단어 매핑 생성
    async createUserWordsMap(userId, wordsId, data = null) {
        const userWordsMap = this.userWordsMapRepository.create({
            user_id: userId,
            words_id: wordsId,
            data
        });
        return await this.userWordsMapRepository.save(userWordsMap);
    }

    // 사용자의 단어 매핑 조회
    async findUserWordsMapsByUserId(userId) {
        return await this.userWordsMapRepository.find({
            where: { user_id: userId },
            relations: ['user', 'words']
        });
    }
}

module.exports = UserWordsMapService;


