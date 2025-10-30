const { EntitySchema } = require('typeorm');
const { TimestampMixin } = require('./base');

const ProgressLogSchema = new EntitySchema({
    name: 'ProgressLog',
    tableName: 'progress_log',
    columns: {
        id: {
            primary: true,
            type: 'int',
            generated: true
        },
        user_id: {
            type: 'int',
            nullable: false
        },
        started_at: {
            type: 'timestamp',
            nullable: false
        },
        type: {
            type: 'enum',
            enum: ['roadmap', 'solo_training', 'hwasang_trainig'],
            nullable: false
        },
        data: {
            type: 'jsonb',
            nullable: true
        },
        ...TimestampMixin
    },
    relations: {
        user: {
            target: 'User',
            type: 'many-to-one',
            joinColumn: {
                name: 'user_id',
                referencedColumnName: 'id'
            },
            nullable: false
        }
    }
});

/**
 * 3. 피드백 및 로드맵/평가 기록 모델 ( ProgressLog)
 */
/**
 * @typedef {Object} EvaluationScores
 * @property {number} overall - 전체 점수
 * @property {number} ddaram - 따라 말하기
 * @property {number} ssro - 스스로 말하기
 * @property {number} aladg - 알아듣기
 * @property {number} ermdg - 의미 말하기
 * @property {number} [active_score] - 활동 점수 (로드맵에만 있음)
 */

/**
 * @typedef {Object} RoadmapEvaluation
 * @property {string} type - 교안 유형 ("같은 글자", "그림보고 이름" 등)
 * @property {number} level - 레벨
 * @property {string} evaluation_type - 평가 유형 ("따라말하기" 등)
 * @property {number} score - 점수
 */

class ProgressLogData {
    /** @type {number} */
    user_id;
    /** @type {boolean} */
    is_evaluation; // true: 평가 결과, false: 로드맵 진행 상황
    /** @type {string} */
    time_stamp; // 시간 정보는 문자열로 가정

    /**
     * @type {{name: string, completed: boolean | undefined, gyoans: GyoanEvaluation[], time_stamp: string}}
     * - 'evaluation' 또는 'roadmap' 데이터 중 하나를 담음
     */
    detail;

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

module.exports.ProgressLogData = ProgressLogData;

module.exports = ProgressLogSchema;
