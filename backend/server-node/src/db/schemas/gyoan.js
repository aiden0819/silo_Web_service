const { EntitySchema } = require('typeorm');
const { TimestampMixin } = require('./base');

const GyoanSchema = new EntitySchema({
    name: 'Gyoan',
    tableName: 'gyoan',
    columns: {
        id: {
            primary: true,
            type: 'int',
            generated: true
        },
        title: {
            type: 'varchar',
            length: 200,
            nullable: false
        },
        is_user_created:{
            type: "bool",
            nullable: false
        },
        type: {
            type: 'enum',
            enum: ['같은 글자', '그림보고 이름', '예 아니오',"단어 발음", "자동 구어","지시 수행", "동의어","반의어", "문장 빈칸","그림보고 문장"],
            nullable: false
        },
        level: {
            type: 'enum',
            enum: ['1', '2', '3'],
            nullable: false
        },
        evaluation_type: {
            type: 'enum',
            enum: ['따라말하기', '스스로말하기', '알아듣기', '이름대기'],
            nullable: false
        },
        data: {
            type: 'jsonb',
            nullable: true
        },
        words: {
            type: 'jsonb',
            nullable: true
        },
        ...TimestampMixin
    }
});

/**
 * 4. 교안(Gyoan) 정보 모델
 */

/**
 * @typedef {Object} SoundInfo
 * @property {string} path
 * @property {number} start
 * @property {number} end
 */

/**
 * @typedef {Object} DescItem
 * @property {string} word - 설명 텍스트
 * @property {SoundInfo} sound - 사운드 정보
 */

class GyoanData {
    /** @type {DescItem[]} */
    desc;

    /**
     * @param {{desc: DescItem[]}} data
     */
    constructor(data) {
        this.desc = data.desc;
    }
}

//---

/**
 * 5. 단어(Word) 정보 모델
 */

/**
 * @typedef {Object} WordData
 * @property {string} word - 단어
 * @property {string[]} option - 선택지
 * @property {number} a_idx - 정답 인덱스
 */

/**
 * @typedef {Object} WordItem
 * @property {string} word - 단어 이름
 * @property {string} image - 이미지 경로
 * @property {SoundInfo} sound - 사운드 정보 (단어)
 * @property {WordData} data - 문제 데이터
 */

class GyoanWords {
    /** @type {{img: string, sound: string}} */
    base_path;
    /** @type {WordItem[]} */
    words;

    /**
     * @param {{base_path: {img: string, sound: string}, words: WordItem[]}} data
     */
    constructor(data) {
        this.base_path = data.base_path;
        this.words = data.words;
    }
}

module.exports.GyoanData = GyoanData;
module.exports.GyoanWords = GyoanWords;

module.exports = GyoanSchema;
