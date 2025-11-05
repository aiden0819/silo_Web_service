const { EntitySchema } = require('typeorm');

const TimestampMixin = {
    created_at: {
        type: 'timestamptz',
        default: () => 'CURRENT_TIMESTAMP',
        createDate: true,
        nullable: false
    },
    updated_at: {
        type: 'timestamptz',
        default: () => 'CURRENT_TIMESTAMP',
        onUpdate: 'CURRENT_TIMESTAMP',
        updateDate: true,
        nullable: false
    }
};

module.exports = {
    TimestampMixin
};
