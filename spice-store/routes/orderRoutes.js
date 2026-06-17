const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { requireLogin } = require('../middleware/auth');

router.use(requireLogin);

router.get('/checkout', orderController.checkoutForm);
router.post('/checkout', orderController.placeOrder);
router.get('/', orderController.myOrders);
router.get('/:id', orderController.showOrder);

module.exports = router;
