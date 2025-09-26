const express = require('express');
const router = express.Router();
const container = require('../utils/container');

// Restaurants
router.post('/restaurants', container.restaurantController.createRestaurant);
router.get('/restaurants', container.restaurantController.list);
router.get('/restaurants/:slug', container.restaurantController.get);

// Orders
router.post('/orders', container.orderController.create);
router.get('/orders/:orderNumber', container.orderController.get);
router.patch('/orders/:orderNumber/status', container.orderController.updateStatus);

// Users
router.post('/users', container.userController.create);

module.exports = router;
