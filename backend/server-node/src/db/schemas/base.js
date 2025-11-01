const { EntitySchema } = require('typeorm');

const TimestampMixin = {
    created_at: {
        type: 'timestamp with time zone',
        createDate: true,
        nullable: false
    },
    updated_at: {
        type: 'timestamp with time zone',
        updateDate: true,
        nullable: false
    }
};

module.exports = {
    TimestampMixin
};
