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
        { user2_id: userId },
      ],
      relations: ['user1', 'user2'],
    });
  }

  /**
   * 특정 patient + otherUser + relation 조합의 매핑 하나 찾기
   */
  async findMapBetween({ patientId, otherUserId, relation }) {
    return await this.userMapRepository.findOne({
      where: {
        user1_id: patientId,
        user2_id: otherUserId,
        relation,
      },
      relations: ['user1', 'user2'],
    });
  }

  /**
   * 환자 + 보호자/치료사를 묶는 UserMap 생성
   * - 규칙:
   *   - user1_id = patient.id
   *   - user2_id = otherUser.id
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

    // 이미 존재하는 매핑이면 그대로 리턴
    const exists = await this.findMapBetween({
      patientId: patient.id,
      otherUserId: otherUser.id,
      relation,
    });
    if (exists) return exists;

    const baseData = {
      users: {
        patient: {
          id: patient.id,
          user_id: patient.user_id,
          type: patient.type,
        },
        [relation]: {
          id: otherUser.id,
          user_id: otherUser.user_id,
          type: otherUser.type,
        },
      },
      ...extraData,
    };

    const entity = this.userMapRepository.create({
      user1_id: patient.id,
      user2_id: otherUser.id,
      relation,
      is_uploaded: false,
      data: baseData,
    });

    const saved = await this.userMapRepository.save(entity);

    return await this.userMapRepository.findOne({
      where: { id: saved.id },
      relations: ['user1', 'user2'],
    });
  }

  /**
   * 🔥 login / /rooms / /call/rooms 등에서 사용하는 헬퍼
   * - 주어진 userId 기준으로 관련된 UserMap들을 조회하고
   *   각 UserMap의 data.roomId가 없으면 생성해 저장
   * - 최종적으로 roomId가 채워진 UserMap 배열을 반환
   */
  async ensureRoomIdsForUser(userId) {
    const maps = await this.findUserMapsByUserId(userId);
    if (!maps || maps.length === 0) return [];

    for (const map of maps) {
      if (!map.data || typeof map.data !== 'object') {
        map.data = {};
      }

      // 이미 roomId 있으면 건너뜀
      if (map.data.roomId) continue;

      // roomId 생성 규칙 (원하는 대로 바꿀 수 있음)
      // 예: room-patientId-otherUserId-mapId
      const patientId = map.user1_id;
      const otherUserId = map.user2_id;
      map.data.roomId = `room-${patientId}-${otherUserId}-${map.id}`;

      await this.userMapRepository.save(map);
    }

    // relations 포함해서 다시 조회
    return await this.findUserMapsByUserId(userId);
  }
}

module.exports = UserMapService;
