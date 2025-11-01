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
 * 3. 피드백 및 로드맵/평가 기록 모델 (ProgressLog)
 */

/**
 * EvaluationScores: JSON 필드 'data' 내부에 포함되는 평가 점수 구조
 */
class EvaluationScores {
    /**
     * @param {{overall: number, ddaram: number, ssro: number, aladg: number, ermdg: number, active_score?: number}} scoresData
     */
    constructor(scoresData) {
        this.overall = scoresData.overall || 0.0;
        this.ddaram = scoresData.ddaram || 0.0;
        this.ssro = scoresData.ssro || 0.0;
        this.aladg = scoresData.aladg || 0.0;
        this.ermdg = scoresData.ermdg || 0.0;
        this.active_score = scoresData.active_score;
    }
}

/**
 * RoadmapEvaluation: JSON 필드 'data' 내부에 포함되는 교안 평가 항목
 */
class RoadmapEvaluation {
    /**
     * @param {{id: number, type: string, level: number, evaluation_type: string, score: number, active_score?: number, time_stamp?: string}} gyoanData
     */
    constructor(gyoanData) {
        this.id = gyoanData.id || 0;
        this.type = gyoanData.type || '';
        this.level = gyoanData.level || 0;
        this.evaluation_type = gyoanData.evaluation_type || '';
        this.active_score = gyoanData.active_score;
        this.score = gyoanData.score || 0.0;
        this.time_stamp = gyoanData.time_stamp || '';
    }
}

/**
 * RoadmapData: roadmap 데이터 구조
 */
class RoadmapData {
    /** @type {string} */
    name;
    /** @type {boolean} */
    completed;
    /** @type {RoadmapEvaluation[]} */
    gyoans;
    /** @type {EvaluationScores} */
    evaluation;

    /**
     * @param {{name: string, completed: boolean, gyoans: Array, evaluation: Object}} roadmapData
     */
    constructor(roadmapData) {
        this.name = roadmapData.name || '';
        this.completed = roadmapData.completed || false;
        this.gyoans = (roadmapData.gyoans || []).map(g => new RoadmapEvaluation(g));
        this.evaluation = new EvaluationScores(roadmapData.evaluation || {});
    }
}

/**
 * ProgressLogData: ProgressLog 테이블의 'data' 필드 내부 구조를 담는 메인 클래스
 */
class ProgressLogData {
    /** @type {number} */
    user_id;
    /** @type {boolean} */
    is_diagnosis;
    /** @type {RoadmapData|null} */
    roadmap;
    /** @type {EvaluationScores|null} */
    evaluation;

    /**
     * @param {Object} rawData - progress_log 원본 데이터 항목
     */
    constructor(rawData) {
        this.user_id = rawData.user_id || 0;
        this.is_diagnosis = rawData.is_diagnosis || false;
        
        if (this.is_diagnosis) {
            // 진단 데이터인 경우 evaluation 필드 처리
            const evaluationData = rawData.evaluation || {};
            this.evaluation = new EvaluationScores(evaluationData);
            this.roadmap = null;
        } else {
            // 로드맵 데이터인 경우 roadmap 필드 처리
            const roadmapData = rawData.roadmap || {};
            this.roadmap = new RoadmapData(roadmapData);
            this.evaluation = null;
        }
    }
}

module.exports.EvaluationScores = EvaluationScores;
module.exports.RoadmapEvaluation = RoadmapEvaluation;
module.exports.RoadmapData = RoadmapData;
module.exports.ProgressLogData = ProgressLogData;

module.exports = ProgressLogSchema;
