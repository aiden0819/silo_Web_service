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
 * @typedef {Object} EvaluationScores
 * @property {number} overall - 전체 점수
 * @property {number} ddaram - 따라 말하기
 * @property {number} ssro - 스스로 말하기
 * @property {number} aladg - 알아듣기
 * @property {number} ermdg - 의미 말하기
 * @property {number} [active_score] 
 */

class UserMapFeedBackData {
    /** @type {number} */
    user_id;
    /** @type {boolean} */
    is_evaluation; // true: 평가 결과, false: 로드맵 진행 상황
    /** @type {string} */
    time_stamp; // 시간 정보는 문자열로 가정
    /** @type {string} */
    ai_feedback=""
    /** @type {EvaluationScores} */
    scores;

    /**
     * @param {Object} data - progress_log 원본 데이터 항목 (배열의 각 요소)
     */
    constructor(data) {
        this.user_id = data.user_id;
        this.is_evaluation = data.is_evaluation;

        if (data.is_evaluation) {
            this.detail = data.evaluation;
            this.scores = {
                overall: data.evaluation.overall,
                ddaram: data.evaluation.ddaram,
                ssro: data.evaluation.ssro,
                aladg: data.evaluation.aladg,
                ermdg: data.evaluation.ermdg,
            };
        } else {
            this.detail = data.roadmap;
            this.scores = data.roadmap.evaluation;
        }
        this.time_stamp = this.detail.time_stamp;
    }
}

module.exports.UserMapFeedBackData = UserMapFeedBackData;

module.exports = UserMapFeedBackSchema;
