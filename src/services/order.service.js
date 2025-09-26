const { v4: uuidv4 } = require('uuid');

class OrderService {
  constructor(orderRepo) {
    this.orderRepo = orderRepo;
  }

  async createOrder(payload) {
    if (!payload.items || payload.items.length === 0) {
      const err = new Error('Order must contain items');
      err.status = 400;
      throw err;
    }
    const total = payload.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const orderData = {
      order_number: `ORD-${Math.floor(Math.random()*90000)+10000}`,
      user_id: payload.userId,
      restaurant_id: payload.restaurantId,
      total,
      status: 'confirmed'
    };
    return this.orderRepo.create(orderData, payload.items);
  }

  async getOrder(orderNumber) {
    const order = await this.orderRepo.findByOrderNumber(orderNumber);
    if (!order) {
      const err = new Error('Order not found');
      err.status = 404;
      throw err;
    }
    return order;
  }

  async updateStatus(orderNumber, status) {
    const [updated] = await this.orderRepo.updateStatus(orderNumber, status);
    return updated;
  }
}

module.exports = OrderService;