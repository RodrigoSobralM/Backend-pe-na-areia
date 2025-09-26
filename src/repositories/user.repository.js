const db = require('../db/knex');

class UserRepository {
  async create(payload) {
    const [user] = await db('users').insert(payload).returning('*');
    return user;
  }

  async findByEmail(email) {
    return db('users').where({ email }).first();
  }
}

module.exports = UserRepository;
