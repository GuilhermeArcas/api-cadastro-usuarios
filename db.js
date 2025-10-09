const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'crud_usuarios',
    password: '456321gui',
    port: 5432,
});

module.exports = pool;