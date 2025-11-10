const db = require('../config/database');

class User {
  // Find all users
  static findAll(callback) {
    const query = 'SELECT * FROM users';
    db.query(query, callback);
  }
  
  // Find user by ID
  static findById(id, callback) {
    const query = 'SELECT * FROM users WHERE id = ?';
    db.query(query, [id], callback);
  }
  
  // Create new user
  static create(userData, callback) {
    const query = 'INSERT INTO users SET ?';
    db.query(query, userData, callback);
  }
  
  // Update user
  static update(id, userData, callback) {
    const query = 'UPDATE users SET ? WHERE id = ?';
    db.query(query, [userData, id], callback);
  }
  
  // Delete user
  static delete(id, callback) {
    const query = 'DELETE FROM users WHERE id = ?';
    db.query(query, [id], callback);
  }
}

module.exports = User;
