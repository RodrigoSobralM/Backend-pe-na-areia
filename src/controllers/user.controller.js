class UserController {
  constructor(service) {
    this.service = service;
  }

  create = async (req, res, next) => {
    try {
      const user = await this.service.createUser(req.body);
      res.status(201).json(user);
    } catch (err) { next(err); }
  }
}

module.exports = UserController;