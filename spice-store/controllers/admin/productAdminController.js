const Product = require('../../models/Product');
const Category = require('../../models/Category');
const { validationResult } = require('express-validator');

exports.list = async (req, res) => {
  const products = await Product.findAll({ activeOnly: false });
  res.render('admin/products/index', { products });
};

exports.newForm = async (req, res) => {
  const categories = await Category.findAll();
  res.render('admin/products/form', { product: null, categories });
};

exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash('error', errors.array().map((e) => e.msg).join(', '));
    return res.redirect('/admin/products/new');
  }
  const { categoryId, name, description, unit, price, stockQty, imageUrl } = req.body;
  await Product.create({ categoryId, name, description, unit, price, stockQty, imageUrl });
  req.flash('success', 'Product created.');
  res.redirect('/admin/products');
};

exports.editForm = async (req, res) => {
  const [product, categories] = await Promise.all([
    Product.findById(req.params.id),
    Category.findAll(),
  ]);
  if (!product) {
    req.flash('error', 'Product not found.');
    return res.redirect('/admin/products');
  }
  res.render('admin/products/form', { product, categories });
};

exports.update = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash('error', errors.array().map((e) => e.msg).join(', '));
    return res.redirect(`/admin/products/${req.params.id}/edit`);
  }
  const { categoryId, name, description, unit, price, stockQty, imageUrl, isActive } = req.body;
  await Product.update(req.params.id, {
    categoryId, name, description, unit, price, stockQty, imageUrl,
    isActive: isActive === 'on',
  });
  req.flash('success', 'Product updated.');
  res.redirect('/admin/products');
};

exports.remove = async (req, res) => {
  await Product.remove(req.params.id);
  req.flash('success', 'Product deleted.');
  res.redirect('/admin/products');
};
