const pool = require('../config/db');

const Cart = {
  async findByUser(userId) {
    const [rows] = await pool.query(
      `SELECT ci.id, ci.quantity, p.id AS product_id, p.name, p.price, p.unit,
              p.stock_qty, p.image_url, (ci.quantity * p.price) AS subtotal
       FROM cart_items ci JOIN products p ON ci.product_id = p.id
       WHERE ci.user_id = ? ORDER BY ci.added_at`,
      [userId]
    );
    return rows;
  },

  async addOrUpdate(userId, productId, quantity) {
    await pool.query(
      `INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`,
      [userId, productId, quantity]
    );
  },

  async setQuantity(userId, productId, quantity) {
    await pool.query(
      'UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?',
      [quantity, userId, productId]
    );
  },

  async remove(userId, productId) {
    await pool.query('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?', [userId, productId]);
  },

  async clear(userId, connection = pool) {
    await connection.query('DELETE FROM cart_items WHERE user_id = ?', [userId]);
  },
};

module.exports = Cart;
