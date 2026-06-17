const pool = require('../config/db');

const Order = {
  async createFromCart(userId, cartItems, shippingAddress) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      const total = cartItems.reduce((sum, item) => sum + Number(item.subtotal), 0);

      const [orderResult] = await connection.query(
        'INSERT INTO orders (user_id, shipping_address, total_amount) VALUES (?, ?, ?)',
        [userId, shippingAddress, total]
      );
      const orderId = orderResult.insertId;

      for (const item of cartItems) {
        if (item.quantity > item.stock_qty) {
          throw new Error(`Insufficient stock for ${item.name}`);
        }
        await connection.query(
          `INSERT INTO order_items (order_id, product_id, quantity, unit_price, subtotal)
           VALUES (?, ?, ?, ?, ?)`,
          [orderId, item.product_id, item.quantity, item.price, item.subtotal]
        );
        await connection.query(
          'UPDATE products SET stock_qty = stock_qty - ? WHERE id = ?',
          [item.quantity, item.product_id]
        );
      }

      await connection.query('DELETE FROM cart_items WHERE user_id = ?', [userId]);

      await connection.commit();
      return orderId;
    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      connection.release();
    }
  },

  async findByUser(userId) {
    const [rows] = await pool.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY order_date DESC',
      [userId]
    );
    return rows;
  },

  async findAll() {
    const [rows] = await pool.query(
      `SELECT o.*, u.name AS customer_name, u.email AS customer_email
       FROM orders o JOIN users u ON o.user_id = u.id ORDER BY o.order_date DESC`
    );
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM orders WHERE id = ?', [id]);
    return rows[0];
  },

  async findItems(orderId) {
    const [rows] = await pool.query(
      `SELECT oi.*, p.name FROM order_items oi
       JOIN products p ON oi.product_id = p.id WHERE oi.order_id = ?`,
      [orderId]
    );
    return rows;
  },

  async updateStatus(orderId, status) {
    await pool.query('UPDATE orders SET status = ? WHERE id = ?', [status, orderId]);
  },
};

module.exports = Order;
