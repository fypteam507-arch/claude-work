const Order = require('../models/Order');
const Cart = require('../models/Cart');

exports.checkoutForm = async (req, res) => {
  const items = await Cart.findByUser(req.session.user.id);
  if (items.length === 0) {
    req.flash('error', 'Your cart is empty.');
    return res.redirect('/cart');
  }
  const total = items.reduce((sum, i) => sum + Number(i.subtotal), 0);
  res.render('orders/checkout', { items, total });
};

exports.placeOrder = async (req, res) => {
  const userId = req.session.user.id;
  const { shippingAddress } = req.body;

  if (!shippingAddress || shippingAddress.trim().length < 5) {
    req.flash('error', 'Please provide a valid shipping address.');
    return res.redirect('/orders/checkout');
  }

  const items = await Cart.findByUser(userId);
  if (items.length === 0) {
    req.flash('error', 'Your cart is empty.');
    return res.redirect('/cart');
  }

  try {
    const orderId = await Order.createFromCart(userId, items, shippingAddress.trim());
    req.flash('success', `Order #${orderId} placed successfully!`);
    res.redirect('/orders');
  } catch (err) {
    req.flash('error', err.message || 'Could not place order.');
    res.redirect('/cart');
  }
};

exports.myOrders = async (req, res) => {
  const orders = await Order.findByUser(req.session.user.id);
  res.render('orders/index', { orders });
};

exports.showOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order || (order.user_id !== req.session.user.id && req.session.user.role !== 'admin')) {
    req.flash('error', 'Order not found.');
    return res.redirect('/orders');
  }
  const items = await Order.findItems(order.id);
  res.render('orders/show', { order, items });
};
