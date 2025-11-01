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
            enum: ['같은글자', '그림보고이름', '예아니오',"발음", "자동구어","지시수행", "동의어","반의어","짝있는단어", "문장빈칸","그림보고문장"],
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
 * SoundInfo: 사운드 경로 및 시작/종료 시간 정보
 */
class SoundInfo {
    /**
     * @param {string} path
     * @param {number} start
     * @param {number} end
     */
    constructor(path, start, end) {
        this.path = path;
        this.start = start;
        this.end = end;
    }
}

/**
 * DescItem: 교안 설명의 개별 항목
 */
class DescItem {
    /**
     * @param {string} word
     * @param {{path: string, start: number, end: number}} soundData
     */
    constructor(word, soundData) {
        this.word = word;
        this.sound = new SoundInfo(
            soundData.path || '',
            soundData.start || 0,
            soundData.end || 0
        );
    }
}

/**
 * GyoanData: 교안의 'data' 필드 내부 구조 (DescItem 목록)
 */
class GyoanData {
    /** @type {DescItem[]} */
    desc;

    /**
     * @param {{desc: Array<{word: string, sound: {path: string, start: number, end: number}}>}} data
     */
    constructor(data) {
        this.desc = (data.desc || []).map(item => 
            new DescItem(item.word, item.sound)
        );
    }
}

/**
 * WordData: 단어 항목 내의 문제 데이터 (선택지, 정답)
 */
class WordData {
    /**
     * @param {{word: string, option: string[], a_idx: number}} data
     */
    constructor(data) {
        this.word = data.word || '';
        this.option = data.option || [];
        this.a_idx = data.a_idx || 0;
    }
}

/**
 * WordItem: 교안 단어 목록의 개별 항목
 */
class WordItem {
    /**
     * @param {{word: string, image: string, sound: {path: string, start: number, end: number}, data: {word: string, option: string[], a_idx: number}}} item
     */
    constructor(item) {
        this.word = item.word || '';
        this.image = item.image || '';
        
        const soundData = item.sound || {};
        this.sound = new SoundInfo(
            soundData.path || '',
            soundData.start || 0,
            soundData.end || 0
        );
        
        this.data = new WordData(item.data || {});
    }
}

/**
 * GyoanWords: 교안의 'words' 필드 내부 구조 (기본 경로 및 WordItem 목록)
 */
class GyoanWords {
    /** @type {{img: string, sound: string}} */
    base_path;
    /** @type {WordItem[]} */
    words;

    /**
     * @param {{base_path: {img: string, sound: string}, words: Array<{word: string, image: string, sound: {path: string, start: number, end: number}, data: {word: string, option: string[], a_idx: number}}>}} data
     */
    constructor(data) {
        this.base_path = data.base_path || {};
        this.words = (data.words || []).map(item => new WordItem(item));
    }
}

module.exports.SoundInfo = SoundInfo;
module.exports.DescItem = DescItem;
module.exports.GyoanData = GyoanData;
module.exports.WordData = WordData;
module.exports.WordItem = WordItem;
module.exports.GyoanWords = GyoanWords;

module.exports = GyoanSchema;
