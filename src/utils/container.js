const RestaurantRepository = require('../repositories/restaurant.repository');
const OrderRepository = require('../repositories/order.repository');
const UserRepository = require('../repositories/user.repository');

const RestaurantService = require('../services/restaurant.service');
const OrderService = require('../services/order.service');
const UserService = require('../services/user.service');

const RestaurantController = require('../controllers/restaurant.controller');
const OrderController = require('../controllers/order.controller');
const UserController = require('../controllers/user.controller');

const restaurantRepo = new RestaurantRepository();
const orderRepo = new OrderRepository();
const userRepo = new UserRepository();

const restaurantService = new RestaurantService(restaurantRepo);
const orderService = new OrderService(orderRepo);
const userService = new UserService(userRepo);

module.exports = {
  restaurantController: new RestaurantController(restaurantService),
  orderController: new OrderController(orderService),
  userController: new UserController(userService)
};