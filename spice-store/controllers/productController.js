const Product = require('../models/Product');
const Category = require('../models/Category');

exports.list = async (req, res) => {
  const { categoryId, search } = req.query;
  const [products, categories] = await Promise.all([
    Product.findAll({ categoryId, search }),
    Category.findAll(),
  ]);
  res.render('products/index', { products, categories, categoryId, search: search || '' });
};

exports.show = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    req.flash('error', 'Product not found.');
    return res.redirect('/products');
  }
  res.render('products/show', { product });
};
