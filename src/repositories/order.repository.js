const db = require('../db/knex');

class OrderRepository {
  async create(orderData, items) {
    return await db.transaction(async (trx) => {
      const [order] = await trx('orders')
        .insert(orderData)
        .returning('*');

      for (const item of items) {
        await trx('order_items').insert({
          order_id: order.id,
          product_id: item.productId,
          quantity: item.quantity,
          price: item.price,
          observations: item.observations
        });
      }

      return order;
    });
  }

  async findByOrderNumber(orderNumber) {
    const order = await db('orders').where({ order_number: orderNumber }).first();
    if (!order) return null;
    const items = await db('order_items')
      .where({ order_id: order.id })
      .join('products', 'order_items.product_id', '=', 'products.id')
      .select('order_items.*', 'products.name');
    return { ...order, items };
  }

  async updateStatus(orderNumber, status) {
    return db('orders')
      .where({ order_number: orderNumber })
      .update({ status })
      .returning('*');
  }
}

module.exports = OrderRepository;