const bcrypt = require('bcryptjs');
const { UserService } = require('../service');
const WebrtcRoomService = require('../service/webrtc_room');

async function getLoginDtoByUserId({ userIdString, password }) {
    const userService = new UserService();
    const webrtcRoomService = new WebrtcRoomService();

    // 1) user_id로 유저 찾기
    const user = await userService.findUserByUserId(userIdString);
    if (!user) {
        const error = new Error('User not found');
        error.status = 404;
        throw error;
    }

    // 2) 비밀번호 검증
    let isValid = false;
    try {
        if (user.password && user.password.startsWith('$2')) {
            // bcrypt 해시
            isValid = await bcrypt.compare(password, user.password);
        } else {
            // 혹시 평문 저장된 경우 대비
            isValid = user.password === password;
        }
    } catch (_) {
        isValid = false;
    }

    if (!isValid) {
        const error = new Error('Invalid credentials');
        error.status = 401;
        console.error('[login_dto] Invalid credentials for user:', userIdString);
        throw error;
    }

    // 3) UserMap 기반 roomId 보장 + 매핑 가져오기
    const userPkId = user.id;  // users.id (PK)
    const mapsWithRooms = await webrtcRoomService.ensureRoomsForUser(userPkId);

    // 4) 프론트에서 쓰기 쉬운 형태로 변환
    const rooms = mapsWithRooms.map((map) => {
        const isUser1 = map.user1_id === userPkId;
        const peer = isUser1 ? map.user2 : map.user1;

        return {
            roomId: map.data?.roomId || null,
            relation: map.relation,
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

    // 5) 최종 DTO 반환
    return {
        user: {
            id: user.id,
            user_id: user.user_id,
            type: user.type,
            data: user.data ?? null,
        },
        rooms,        // 로그인한 사람이 참여 가능한 모든 화상통화 room 정보
        authenticated: true,
    };
}

async function getLogoutDto() {
    return {
        authenticated: false,
    };
}

module.exports = {
    getLoginDtoByUserId,
    getLogoutDto,
};
