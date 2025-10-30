const { EntitySchema } = require('typeorm');
const { TimestampMixin } = require('./base');

const BadgeSchema = new EntitySchema({
    name: 'Badge',
    tableName: 'badge',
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
        badge: {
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

module.exports = BadgeSchema;
