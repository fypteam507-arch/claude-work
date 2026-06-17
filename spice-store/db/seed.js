require('dotenv').config();
const bcrypt = require('bcrypt');
const pool = require('../config/db');

async function seed() {
  const [catRows] = await pool.query(
    `INSERT INTO categories (name, description) VALUES
      ('Whole Spices', 'Unground whole spices'),
      ('Ground Spices', 'Powdered spices'),
      ('Spice Blends', 'Mixed spice blends and masalas'),
      ('Herbs', 'Dried culinary herbs')`
  );
  const baseCatId = catRows.insertId;

  await pool.query(
    `INSERT INTO products (category_id, name, description, unit, price, stock_qty, image_url) VALUES
      (?, 'Black Peppercorns', 'Premium whole black pepper', '100g', 250.00, 50, '/images/black-pepper.jpg'),
      (?, 'Cinnamon Sticks', 'Ceylon cinnamon sticks', '50g', 180.00, 40, '/images/cinnamon.jpg'),
      (?, 'Turmeric Powder', 'Pure ground turmeric', '200g', 120.00, 100, '/images/turmeric.jpg'),
      (?, 'Red Chili Powder', 'Spicy ground red chili', '200g', 150.00, 80, '/images/chili.jpg'),
      (?, 'Garam Masala', 'House blend garam masala', '100g', 220.00, 60, '/images/garam-masala.jpg'),
      (?, 'Curry Powder', 'Classic curry spice blend', '150g', 200.00, 45, '/images/curry-powder.jpg'),
      (?, 'Dried Oregano', 'Sun-dried oregano leaves', '50g', 160.00, 30, '/images/oregano.jpg'),
      (?, 'Dried Basil', 'Aromatic dried basil leaves', '50g', 160.00, 30, '/images/basil.jpg')`,
    [baseCatId, baseCatId, baseCatId + 1, baseCatId + 1, baseCatId + 2, baseCatId + 2, baseCatId + 3, baseCatId + 3]
  );

  const adminHash = await bcrypt.hash('Admin@123', 10);
  await pool.query(
    `INSERT INTO users (name, email, password_hash, role, address, phone) VALUES (?, ?, ?, 'admin', 'Store HQ', '0000000000')`,
    ['Store Admin', 'admin@spicestore.com', adminHash]
  );

  console.log('Seed complete. Admin login: admin@spicestore.com / Admin@123');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
