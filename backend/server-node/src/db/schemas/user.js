const { EntitySchema } = require('typeorm');
const { TimestampMixin } = require('./base');

const UserSchema = new EntitySchema({
    name: 'User',
    tableName: 'users',
    columns: {
        id: {
            primary: true,
            type: 'int',
            generated: true
        },
        user_id: {
            type: 'varchar',
            length: 64,
            unique: true,
            nullable: false
        },
        password: {
            type: 'varchar',
            length: 128,
            nullable: false
        },
        type: {
            type: 'enum',
            enum: ['patient', 'caregiver', 'therapist'],
            nullable: false
        },
        data: {
            type: 'jsonb',
            nullable: true
        },
        ...TimestampMixin
    }
});
/**
 * 1. 기본 사용자 정보 모델 (User)
 * - 'user' 데이터에 해당
 */
class UserData {
    constructor({ user_name, phone, birth, gender }) {
        this.user_name = user_name;
        this.phone = phone;
        this.birth = birth;
        this.gender = gender;
    }
}

module.exports.UserData = UserData;
module.exports = UserSchema;