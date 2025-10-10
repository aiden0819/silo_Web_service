// 대시보드 조회 시 dto
const { UserService, ProgressLogService, UserMapService } = require('../service');

/**
 * Assemble dashboard DTO using services
 * - Input: userIdString (users.user_id)
 * - Output: {
 *     user: { user_id, type, data },
 *     progress_logs: { roadmap: ProgressLog[] },
 *     user_map: UserMap[]
 *   }
 */
async function getDashboardDtoByUserId(userIdString) {
    const userService = new UserService();
    const progressLogService = new ProgressLogService();
    const userMapService = new UserMapService();

    const user = await userService.findUserByUserId(userIdString);
    if (!user) {
        const error = new Error('User not found');
        error.status = 404;
        throw error;
    }

    const allLogs = await progressLogService.findProgressLogsByUserId(user.id);
    const roadmapLogs = Array.isArray(allLogs)
        ? allLogs.filter((log) => log.type === 'roadmap')
        : [];

    const userMaps = await userMapService.findUserMapsByUserId(user.id);

    return {
        user: {
            user_id: user.user_id,
            type: user.type,
            data: user.data ?? null
        },
        progress_logs: {
            roadmap: roadmapLogs
        },
        user_map: userMaps
    };
}

module.exports = {
    getDashboardDtoByUserId
};
