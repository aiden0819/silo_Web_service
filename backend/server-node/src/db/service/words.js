const { AppDataSource } = require('../db');

class WordsService {
    constructor() {
        this.wordsRepository = AppDataSource.getRepository('Words');
    }

    // 단어 생성
    async createWords(wordsData) {
        const words = this.wordsRepository.create(wordsData);
        return await this.wordsRepository.save(words);
    }

    // 단어 조회
    async findWordsById(id) {
        return await this.wordsRepository.findOne({
            where: { id },
            relations: ['creator']
        });
    }

    // 사용자가 생성한 단어들 조회
    async findWordsByCreator(createdBy) {
        return await this.wordsRepository.find({
            where: { created_by: createdBy }
        });
    }

    // 이미지가 있는 단어들 조회
    async findWordsWithImages() {
        return await this.wordsRepository.find({
            where: { is_img: true }
        });
    }
}

module.exports = WordsService;


