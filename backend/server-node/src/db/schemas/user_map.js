const { EntitySchema } = require('typeorm');
const { TimestampMixin } = require('./base');

const UserMapSchema = new EntitySchema({
    name: 'UserMap',
    tableName: 'user_map',
    columns: {
        id: {
            primary: true,
            type: 'int',
            generated: true
        },
        user1_id: {
            type: 'int',
            nullable: false
        },
        user2_id: {
            type: 'int',
            nullable: false
        },
        relation: {
            type: 'enum',
            enum: ['caregiver', 'therapist'],
            nullable: false
        },
        is_uploaded: {
            type: 'boolean',
            nullable: false,
            default: false
        },
        data: {
            type: 'jsonb',
            nullable: true
        },
        ...TimestampMixin
    },
    relations: {
        user1: {
            target: 'User',
            type: 'many-to-one',
            joinColumn: {
                name: 'user1_id',
                referencedColumnName: 'id'
            },
            nullable: false
        },
        user2: {
            target: 'User',
            type: 'many-to-one',
            joinColumn: {
                name: 'user2_id',
                referencedColumnName: 'id'
            },
            nullable: false
        }
    }
});
/**
 * 3. 피드백 및 로드맵/평가 기록 모델 (UserMapFeedback & ProgressLog)
 */
/**
 * @typedef {Object} Store
 * @property {number} point - 포인트
 * @property {number} gems - 보석
 */

/**
 * @typedef {Object} UploadTexts
 * @property {string} patient - 환자 이름
 * @property {string} caregiver - 보호자 이름
 * @property {string} relation - 관계
 */

/**
 * @typedef {Object} UploadPaths
 * @property {string} patient - 환자 파일 경로
 * @property {string} caregiver - 보호자 파일 경로
 */

/**
 * @typedef {Object} UploadConst
 * @property {{text: UploadTexts, images: UploadPaths, sound: UploadPaths}} const - 기본 정보 업로드
 * @property {{texts: {text_img: Record<string, string>}, images: {source: string[]}, sounds: {source: string[]}}} week_1 - 1주차 활동 업로드
 */

class UserMapData {
    /** @type {Record<string, {name: string, phone: number, birth: number, gender: 'man' | 'woman'}>} */
    users;
    /** @type {Store} */
    store;
    /** @type {string[]} */
    badge;
    /** @type {UploadConst} */
    upload;

    /**
     * @param {Object} data - 'usermap' 원본 데이터
     */
    constructor(data) {
        // user1, user2 등 사용자 목록 추출 (동적 키 처리)
        this.users = {};
        for (const key in data) {
            if (key.startsWith('user')) {
                this.users[key] = data[key];
            }
        }
        
        this.store = data.store;
        this.badge = data.badge;
        this.upload = data.upload;
    }
}

module.exports.UserMapData = UserMapData;
module.exports = UserMapSchema;



