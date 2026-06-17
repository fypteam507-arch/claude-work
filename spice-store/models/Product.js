const pool = require('../config/db');

const Product = {
  async findAll({ categoryId, search, activeOnly = true } = {}) {
    let sql = `SELECT p.*, c.name AS category_name
               FROM products p JOIN categories c ON p.category_id = c.id WHERE 1=1`;
    const params = [];
    if (activeOnly) sql += ' AND p.is_active = TRUE';
    if (categoryId) {
      sql += ' AND p.category_id = ?';
      params.push(categoryId);
    }
    if (search) {
      sql += ' AND p.name LIKE ?';
      params.push(`%${search}%`);
    }
    sql += ' ORDER BY p.name';
    const [rows] = await pool.query(sql, params);
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query(
      `SELECT p.*, c.name AS category_name
       FROM products p JOIN categories c ON p.category_id = c.id WHERE p.id = ?`,
      [id]
    );
    return rows[0];
  },

  async create(data) {
    const { categoryId, name, description, unit, price, stockQty, imageUrl } = data;
    const [result] = await pool.query(
      `INSERT INTO products (category_id, name, description, unit, price, stock_qty, image_url)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [categoryId, name, description || null, unit, price, stockQty, imageUrl || null]
    );
    return result.insertId;
  },

  async update(id, data) {
    const { categoryId, name, description, unit, price, stockQty, imageUrl, isActive } = data;
    await pool.query(
      `UPDATE products SET category_id = ?, name = ?, description = ?, unit = ?,
       price = ?, stock_qty = ?, image_url = ?, is_active = ? WHERE id = ?`,
      [categoryId, name, description || null, unit, price, stockQty, imageUrl || null, isActive, id]
    );
  },

  async remove(id) {
    await pool.query('DELETE FROM products WHERE id = ?', [id]);
  },

  async decrementStock(id, qty, connection = pool) {
    await connection.query('UPDATE products SET stock_qty = stock_qty - ? WHERE id = ?', [qty, id]);
  },
};

module.exports = Product;
