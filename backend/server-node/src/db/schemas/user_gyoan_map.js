const { EntitySchema } = require('typeorm');
const { TimestampMixin } = require('./base');

const UserGyoanMapSchema = new EntitySchema({
    name: 'UserGyoanMap',
    tableName: 'user_gyoan_map',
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
        gyoan_id: {
            type: 'int',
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
        },
        gyoan: {
            target: 'Gyoan',
            type: 'many-to-one',
            joinColumn: {
                name: 'gyoan_id',
                referencedColumnName: 'id'
            },
            nullable: false
        }
    }
});

module.exports = UserGyoanMapSchema;
