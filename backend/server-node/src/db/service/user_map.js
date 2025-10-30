const { AppDataSource } = require('../db');

class UserMapService {
    constructor() {
        this.userMapRepository = AppDataSource.getRepository('UserMap');
    }

    // user_id 가 user1 이거나 user2 인 모든 매핑 조회
    async findUserMapsByUserId(userId) {
        return await this.userMapRepository.find({
            where: [
                { user1_id: userId },
                { user2_id: userId }
            ],
            relations: ['user1', 'user2']
        });
    }
    
}

module.exports = UserMapService;



