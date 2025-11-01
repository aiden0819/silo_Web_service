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
 * Store: 포인트와 보석 정보
 */
class Store {
    /**
     * @param {{point: number, gems: number}} data
     */
    constructor(data) {
        this.point = data.point || 0;
        this.gems = data.gems || 0;
    }
}

/**
 * Diagnosis: 진단 정보
 */
class Diagnosis {
    /**
     * @param {{stroke: boolean, disease_name: string, occurrence: string, objective: number, score: number, gyoan_level: number, intensity: string}} data
     */
    constructor(data) {
        this.stroke = data.stroke || false;
        this.disease_name = data.disease_name || '';
        this.occurrence = data.occurrence || '';
        this.objective = data.objective || 0;
        this.score = data.score || 0;
        this.gyoan_level = data.gyoan_level || 0;
        this.intensity = data.intensity || '';
    }
}

/**
 * WeekActivity: 주차별 활동 기록 (예: week_1)
 */
class WeekActivity {
    /** @type {Record<string, Record<string, any>>} */
    texts; // text_img, text_link 구조
    /** @type {Record<string, string[]>} */
    images; // source 리스트
    /** @type {Record<string, string[]>} */
    link; // source 리스트

    /**
     * @param {{texts: Record<string, Record<string, any>>, images: Record<string, string[]>, link: Record<string, string[]>}} data
     */
    constructor(data) {
        // texts: {text_img: {...}, text_link: {...}}
        this.texts = data.texts || {};
        // images: {source: [...]}
        this.images = data.images || {};
        // link: {source: [...]}
        this.link = data.link || {};
    }
}

/**
 * UserMapData: UserMap 테이블의 'data' 필드 내부 구조를 담는 메인 클래스
 */
class UserMapData {
    /** @type {Record<string, Object>} */
    users; // user1, user2 등의 사용자 정보 (동적 키 처리)
    /** @type {Store} */
    store;
    /** @type {string[]} */
    badge;
    /** @type {Diagnosis|null} */
    diagnosis;
    /** @type {Record<string, WeekActivity>} */
    upload_weeks; // 'upload' 내의 'week_X' 구조

    /**
     * @param {Object} rawData - 'usermap' 원본 데이터
     */
    constructor(rawData) {
        this.users = {};
        this.upload_weeks = {};
        
        // Store, Badge 추출
        this.store = new Store(rawData.store || {});
        this.badge = rawData.badge || [];
        
        // Diagnosis 추출
        const diagnosisData = rawData.diagnosis;
        if (diagnosisData) {
            this.diagnosis = new Diagnosis(diagnosisData);
        } else {
            this.diagnosis = null;
        }
        
        // user1, user2 등 동적 사용자 정보 추출
        for (const key in rawData) {
            if (key.startsWith('user') && typeof rawData[key] === 'object') {
                this.users[key] = rawData[key];
            }
        }
        
        // Upload Data 처리 (week_X 구조)
        const uploadData = rawData.upload || {};
        
        // Dynamic week_X 키 처리
        for (const key in uploadData) {
            if (key.startsWith('week_') && typeof uploadData[key] === 'object') {
                this.upload_weeks[key] = new WeekActivity(uploadData[key]);
            }
        }
    }
}

module.exports.Store = Store;
module.exports.Diagnosis = Diagnosis;
module.exports.WeekActivity = WeekActivity;
module.exports.UserMapData = UserMapData;

module.exports = UserMapSchema;



