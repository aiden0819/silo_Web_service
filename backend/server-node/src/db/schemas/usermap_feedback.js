const { EntitySchema } = require('typeorm');
const { TimestampMixin } = require('./base');

const UserMapFeedBackSchema = new EntitySchema({
    name: 'UserMapFeedBack',
    tableName: 'user_map_feedback',
    columns: {
        id: {
            primary: true,
            type: 'int',
            generated: true
        },
        usermap_id: {
            type: 'int',
            nullable: false
        },
        progress_log_id: {
            type: 'int',
            nullable: true
        },
        data: {
            type: 'jsonb',
            nullable: true
        },
        ...TimestampMixin
    },
    relations: {
        usermap: {
            target: 'UserMap',
            type: 'many-to-one',
            joinColumn: {
                name: 'usermap_id',
                referencedColumnName: 'id'
            },
            nullable: false
        },
        progress_log: {
            target: 'ProgressLog',
            type: 'many-to-one',
            joinColumn: {
                name: 'progress_log_id',
                referencedColumnName: 'id'
            },
            nullable: true
        }
    }
});

/**
 * EvaluationScores: 평가 점수 상세 항목
 */
class EvaluationScores {
    /**
     * @param {{overall: number, ddaram: number, ssro: number, aladg: number, ermdg: number, active_score?: number}} data
     */
    constructor(data) {
        this.overall = data.overall || 0.0;
        this.ddaram = data.ddaram || 0.0;
        this.ssro = data.ssro || 0.0;
        this.aladg = data.aladg || 0.0;
        this.ermdg = data.ermdg || 0.0;
        // 로드맵(roadmap) 평가에만 active_score가 있을 수 있음
        this.active_score = data.active_score || null;
    }
}

/**
 * UserMapFeedBackData: UserMapFeedBack 테이블의 'data' 필드 내부 구조
 */
class UserMapFeedBackData {
    /** @type {number} */
    user_id;
    /** @type {boolean} */
    is_diagnosis; // true: 평가 결과, false: 로드맵 진행 상황
    /** @type {string} */
    time_stamp;
    /** @type {string} */
    ai_feedback;
    /** @type {EvaluationScores} */
    scores;
    /** @type {Object|undefined} */
    detail; // evaluation 또는 roadmap의 상세 내용

    /**
     * @param {Object} rawData - 원본 데이터
     */
    constructor(rawData) {
        this.user_id = rawData.user_id;
        // Python 버전에서는 is_evaluation을 받지만 is_diagnosis로 저장
        this.is_diagnosis = rawData.is_evaluation || false;
        this.ai_feedback = rawData.ai_feedback || '';
        
        // 'evaluation' 또는 'roadmap' 키를 사용하여 점수 및 상세 내용 추출
        const detailKey = this.is_diagnosis ? 'evaluation' : 'roadmap';
        this.detail = rawData[detailKey] || {};
        
        // 점수 정보는 detail 내부의 evaluation 키에서 가져옴
        const scoresData = this.detail.evaluation || this.detail;
        this.scores = new EvaluationScores(scoresData);
        
        // time_stamp는 detail 객체 안에 있다고 가정
        this.time_stamp = this.detail.time_stamp || '';
    }
}

module.exports.EvaluationScores = EvaluationScores;
module.exports.UserMapFeedBackData = UserMapFeedBackData;

module.exports = UserMapFeedBackSchema;
