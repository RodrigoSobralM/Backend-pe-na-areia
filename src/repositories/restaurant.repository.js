const db = require('../db/knex');

class RestaurantRepository {

  async create(restaurant) {
    const [id] = await db('restaurants').insert(restaurant).returning('id');
    return { id, ...restaurant };
  }
  
  async findAll() {
    return db('restaurants').select('*');
  }

  async findBySlug(slug) {
    const restaurant = await db('restaurants').where({ slug }).first();
    if (!restaurant) return null;
    const products = await db('products').where({ restaurant_id: restaurant.id });
    return { ...restaurant, products };
  }
}

module.exports = RestaurantRepository;