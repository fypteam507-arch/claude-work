const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const { requireAdmin } = require('../middleware/auth');
const productAdmin = require('../controllers/admin/productAdminController');
const categoryAdmin = require('../controllers/admin/categoryAdminController');
const orderAdmin = require('../controllers/admin/orderAdminController');

router.use(requireAdmin);

const productValidators = [
  body('categoryId').isInt().withMessage('Category is required.'),
  body('name').trim().notEmpty().withMessage('Product name is required.'),
  body('unit').trim().notEmpty().withMessage('Unit is required.'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number.'),
  body('stockQty').isInt({ min: 0 }).withMessage('Stock quantity must be 0 or more.'),
];

router.get('/products', productAdmin.list);
router.get('/products/new', productAdmin.newForm);
router.post('/products', productValidators, productAdmin.create);
router.get('/products/:id/edit', productAdmin.editForm);
router.post('/products/:id', productValidators, productAdmin.update);
router.post('/products/:id/delete', productAdmin.remove);

const categoryValidators = [
  body('name').trim().notEmpty().withMessage('Category name is required.'),
];

router.get('/categories', categoryAdmin.list);
router.get('/categories/new', categoryAdmin.newForm);
router.post('/categories', categoryValidators, categoryAdmin.create);
router.get('/categories/:id/edit', categoryAdmin.editForm);
router.post('/categories/:id', categoryValidators, categoryAdmin.update);
router.post('/categories/:id/delete', categoryAdmin.remove);

router.get('/orders', orderAdmin.list);
router.post('/orders/:id/status', orderAdmin.updateStatus);

module.exports = router;
