// src/db/service/user_map.js
const { AppDataSource } = require('../db');

class UserMapService {
    constructor() {
        this.userMapRepository = AppDataSource.getRepository('UserMap');
    }

    /**
     * user PK(id)가 user1이거나 user2인 모든 매핑 조회
     * - 여기서 userId는 users.id (PK) 기준
     */
    async findUserMapsByUserId(userId) {
        return await this.userMapRepository.find({
            where: [
                { user1_id: userId },
                { user2_id: userId }
            ],
            relations: ['user1', 'user2']
        });
    }

    /**
     * 환자 + 보호자/치료사를 묶는 UserMap 생성
     * - 규칙:
     *   - user1_id = patientId
     *   - user2_id = otherUserId (caregiver 또는 therapist)
     *   - relation = 'caregiver' | 'therapist'
     *   - data.users 안에 매핑 정보 저장
     */
    async createUserMap({ patient, otherUser, relation, extraData = {} }) {
        if (!patient || !otherUser) {
            throw new Error('patient and otherUser are required');
        }
        if (!['caregiver', 'therapist'].includes(relation)) {
            throw new Error('relation must be caregiver or therapist');
        }

        const baseData = {
            users: {
                patient: {
                    id: patient.id,
                    user_id: patient.user_id,
                    type: patient.type
                },
                [relation]: {
                    id: otherUser.id,
                    user_id: otherUser.user_id,
                    type: otherUser.type
                }
            },
            ...extraData   // 필요하면 roomId, 점수 등 추가
        };

        const entity = this.userMapRepository.create({
            user1_id: patient.id,
            user2_id: otherUser.id,
            relation,
            is_uploaded: false,
            data: baseData
        });

        return await this.userMapRepository.save(entity);
    }

    /**
     * 현재 유저가 포함된 모든 UserMap에 대해
     * data.roomId가 없으면 `usermap-<id>`로 채워주고, 최종 리스트를 반환
     *
     * - userId: users.id (PK)
     */
    async ensureRoomIdsForUser(userId) {
        // 먼저 user1 또는 user2에 포함된 모든 매핑을 가져옴
        const maps = await this.findUserMapsByUserId(userId);
        const savePromises = [];

        for (const map of maps) {
            const data = map.data || {};
            if (!data.roomId) {
                data.roomId = `usermap-${map.id}`;
                map.data = data;
                savePromises.push(this.userMapRepository.save(map));
            }
        }

        if (savePromises.length > 0) {
            await Promise.all(savePromises);
        }

        return maps;
    }
}

module.exports = UserMapService;
