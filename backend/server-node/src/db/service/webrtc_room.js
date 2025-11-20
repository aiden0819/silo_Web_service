// src/db/service/webrtc_room.js
const UserMapService = require('./user_map');

/**
 * WebRTC용 룸 정보를 관리하는 서비스
 * - 내부적으로 UserMapService를 사용해서 user_map 기반 roomId를 보장
 */
class WebrtcRoomService {
    constructor() {
        this.userMapService = new UserMapService();
    }

    /**
     * 로그인한 유저의 PK(id)를 받아서,
     * 1) 해당 유저가 포함된 모든 user_map을 찾고
     * 2) 각 user_map.data.roomId가 없으면 `usermap-<id>`로 채워준다.
     * 3) user1, user2 relation 정보를 그대로 가진 user_map 엔티티 배열을 반환
     */
    async ensureRoomsForUser(userPkId) {
        return await this.userMapService.ensureRoomIdsForUser(userPkId);
    }
}

module.exports = WebrtcRoomService;
