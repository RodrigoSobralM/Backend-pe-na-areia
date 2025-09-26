class RestaurantController {
  constructor(service) {
    this.service = service;
  }

  createRestaurant = async (req, res, next) => {
    try {
      const { name, slug, description } = req.body;
      const data = await this.service.createRestaurant({
        name,
        slug,
        description,
      });
      res.status(201).json(data);
    } catch (err) {
      next(err);
    }
  };

  list = async (req, res, next) => {
    try {
      const data = await this.service.listRestaurants();
      res.json(data);
    } catch (err) {
      next(err);
    }
  };

  get = async (req, res, next) => {
    try {
      const { slug } = req.params;
      const data = await this.service.getRestaurant(slug);
      res.json(data);
    } catch (err) {
      next(err);
    }
  };
}

module.exports = RestaurantController;
