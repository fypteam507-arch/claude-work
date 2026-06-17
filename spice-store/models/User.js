const pool = require('../config/db');

const User = {
  async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  },

  async create({ name, email, passwordHash, address, phone }) {
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password_hash, address, phone) VALUES (?, ?, ?, ?, ?)',
      [name, email, passwordHash, address || null, phone || null]
    );
    return result.insertId;
  },
};

module.exports = User;
