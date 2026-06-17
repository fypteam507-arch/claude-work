const bcrypt = require('bcrypt');
const { validationResult } = require('express-validator');
const User = require('../models/User');

exports.showRegister = (req, res) => res.render('auth/register');

exports.register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash('error', errors.array().map((e) => e.msg).join(', '));
    return res.redirect('/auth/register');
  }

  const { name, email, password, address, phone } = req.body;
  const existing = await User.findByEmail(email);
  if (existing) {
    req.flash('error', 'Email already registered.');
    return res.redirect('/auth/register');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await User.create({ name, email, passwordHash, address, phone });
  req.flash('success', 'Registration successful. Please log in.');
  res.redirect('/auth/login');
};

exports.showLogin = (req, res) => res.render('auth/login');

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findByEmail(email);
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    req.flash('error', 'Invalid email or password.');
    return res.redirect('/auth/login');
  }

  req.session.user = { id: user.id, name: user.name, role: user.role };
  req.flash('success', `Welcome back, ${user.name}!`);
  res.redirect(user.role === 'admin' ? '/admin/products' : '/products');
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/auth/login'));
};
