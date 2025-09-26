class RestaurantService {
  constructor(repo) {
    this.repo = repo;
  }

  async createRestaurant(restaurant) {
    return this.repo.create(restaurant);
  }

  async listRestaurants() {
    return this.repo.findAll();
  }

  async getRestaurant(slug) {
    const r = await this.repo.findBySlug(slug);
    if (!r) {
      const err = new Error('Restaurant not found');
      err.status = 404;
      throw err;
    }
    return r;
  }
}

module.exports = RestaurantService;