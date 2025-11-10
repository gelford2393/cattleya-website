const db = require("../config/database");

class Pools {
  // Find all pools
  static findAll(callback) {
    const query = "SELECT * FROM pools";
    db.query(query, callback);
  }
}
module.exports = Pools;
