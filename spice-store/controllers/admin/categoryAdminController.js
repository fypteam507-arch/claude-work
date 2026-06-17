const Category = require('../../models/Category');
const { validationResult } = require('express-validator');

exports.list = async (req, res) => {
  const categories = await Category.findAll();
  res.render('admin/categories/index', { categories });
};

exports.newForm = (req, res) => res.render('admin/categories/form', { category: null });

exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash('error', errors.array().map((e) => e.msg).join(', '));
    return res.redirect('/admin/categories/new');
  }
  await Category.create(req.body);
  req.flash('success', 'Category created.');
  res.redirect('/admin/categories');
};

exports.editForm = async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    req.flash('error', 'Category not found.');
    return res.redirect('/admin/categories');
  }
  res.render('admin/categories/form', { category });
};

exports.update = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash('error', errors.array().map((e) => e.msg).join(', '));
    return res.redirect(`/admin/categories/${req.params.id}/edit`);
  }
  await Category.update(req.params.id, req.body);
  req.flash('success', 'Category updated.');
  res.redirect('/admin/categories');
};

exports.remove = async (req, res) => {
  try {
    await Category.remove(req.params.id);
    req.flash('success', 'Category deleted.');
  } catch (err) {
    req.flash('error', 'Cannot delete category with existing products.');
  }
  res.redirect('/admin/categories');
};
