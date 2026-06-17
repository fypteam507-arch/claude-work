const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.view = async (req, res) => {
  const items = await Cart.findByUser(req.session.user.id);
  const total = items.reduce((sum, i) => sum + Number(i.subtotal), 0);
  res.render('cart/index', { items, total });
};

exports.add = async (req, res) => {
  const { productId } = req.params;
  const quantity = Math.max(1, parseInt(req.body.quantity, 10) || 1);

  const product = await Product.findById(productId);
  if (!product) {
    req.flash('error', 'Product not found.');
    return res.redirect('/products');
  }
  if (quantity > product.stock_qty) {
    req.flash('error', `Only ${product.stock_qty} ${product.unit} unit(s) available.`);
    return res.redirect(`/products/${productId}`);
  }

  await Cart.addOrUpdate(req.session.user.id, productId, quantity);
  req.flash('success', `${product.name} added to cart.`);
  res.redirect('/cart');
};

exports.update = async (req, res) => {
  const { productId } = req.params;
  const quantity = parseInt(req.body.quantity, 10);
  if (quantity <= 0) {
    await Cart.remove(req.session.user.id, productId);
  } else {
    await Cart.setQuantity(req.session.user.id, productId, quantity);
  }
  res.redirect('/cart');
};

exports.remove = async (req, res) => {
  await Cart.remove(req.session.user.id, req.params.productId);
  req.flash('success', 'Item removed from cart.');
  res.redirect('/cart');
};
