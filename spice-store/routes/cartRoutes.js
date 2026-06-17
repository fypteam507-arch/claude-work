const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { requireLogin } = require('../middleware/auth');

router.use(requireLogin);

router.get('/', cartController.view);
router.post('/add/:productId', cartController.add);
router.post('/update/:productId', cartController.update);
router.post('/remove/:productId', cartController.remove);

module.exports = router;
