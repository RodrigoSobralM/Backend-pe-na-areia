require('dotenv').config();

module.exports = {
  development: {
    client: 'pg',
    connection: {
      host: process.env.PG_HOST || '127.0.0.1',
      user: process.env.PG_USER || 'postgres',
      password: process.env.PG_PASSWORD || '123456',
      database: process.env.PG_DB || 'pe_na_areia'
    },
    migrations: {
      directory: './migrations'
    }
  }
};
