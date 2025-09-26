class UserService {
  constructor(repo) {
    this.repo = repo;
  }

  async createUser(payload) {
    const existing = await this.repo.findByEmail(payload.email);
    if (existing) {
      const err = new Error('Email already in use');
      err.status = 409;
      throw err;
    }
    return this.repo.create(payload);
  }
}

module.exports = UserService;