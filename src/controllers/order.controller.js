class OrderController {
  constructor(service) {
    this.service = service;
  }

  create = async (req, res, next) => {
    try {
      const order = await this.service.createOrder(req.body);
      res.status(201).json(order);
    } catch (err) { next(err); }
  }

  get = async (req, res, next) => {
    try {
      const { orderNumber } = req.params;
      const order = await this.service.getOrder(orderNumber);
      res.json(order);
    } catch (err) { next(err); }
  }

  updateStatus = async (req, res, next) => {
    try {
      const { orderNumber } = req.params;
      const { status } = req.body;
      const updated = await this.service.updateStatus(orderNumber, status);
      res.json(updated);
    } catch (err) { next(err); }
  }
}

module.exports = OrderController;