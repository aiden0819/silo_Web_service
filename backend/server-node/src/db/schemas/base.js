const { EntitySchema } = require('typeorm');

const TimestampMixin = {
    created_at: {
        type: 'timestamp',
        createDate: true,
        nullable: false
    },
    updated_at: {
        type: 'timestamp',
        updateDate: true,
        nullable: false
    }
};

module.exports = {
    TimestampMixin
};
