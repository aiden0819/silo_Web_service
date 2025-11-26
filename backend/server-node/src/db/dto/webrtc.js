// src/db/dto/webrtc.js
const { UserService } = require('../service');
const WebrtcRoomService = require('../service/webrtc_room');

async function getWebrtcRoomsDto(userIdString) {
    const userService = new UserService();
    const webrtcRoomService = new WebrtcRoomService();

    // 1) user_id 문자열로 User 찾기
    const user = await userService.findUserByUserId(userIdString);
    if (!user) {
        const error = new Error('User not found');
        error.status = 404;
        throw error;
    }

    const userPkId = user.id;

    // 2) user_map 기반 roomId 보장
    const mapsWithRooms = await webrtcRoomService.ensureRoomsForUser(userPkId);

    // 3) 프론트에서 쓰기 좋은 형태로 변환
    const rooms = mapsWithRooms.map((map) => {
        const isUser1 = map.user1_id === userPkId;
        const peer = isUser1 ? map.user2 : map.user1;

        return {
            roomId: map.data?.roomId || null,  // 'usermap-<id>' 형태
            relation: map.relation,            // 'caregiver' | 'therapist'
            peer: peer
                ? {
                    id: peer.id,
                    user_id: peer.user_id,
                    type: peer.type,
                    data: peer.data ?? null,
                }
                : null,
        };
    });

    return {
        user: {
            id: user.id,
            user_id: user.user_id,
            type: user.type,
            data: user.data ?? null,
        },
        rooms,
    };
}

/**
 * 가장 첫 번째 방(또는 null)을 반환하는 DTO
 * - “바로 들어갈 기본 방”이 하나만 필요할 때 사용
 */
async function getWebrtcDefaultRoomDto(userIdString) {
    const { user, rooms } = await getWebrtcRoomsDto(userIdString);
    const defaultRoom = rooms.length > 0 ? rooms[0] : null;
    return {
        user,
        room: defaultRoom,
    };
}

module.exports = {
    getWebrtcRoomsDto,
    getWebrtcDefaultRoomDto,
};
