const Order = require('../../models/Order');

exports.list = async (req, res) => {
  const orders = await Order.findAll();
  res.render('admin/orders/index', { orders });
};

exports.updateStatus = async (req, res) => {
  await Order.updateStatus(req.params.id, req.body.status);
  req.flash('success', `Order #${req.params.id} status updated.`);
  res.redirect('/admin/orders');
};
