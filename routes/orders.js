const express = require('express');
const {
  createOrder,
  getOrders,
  getOrder,
  cancelOrder,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/orderController');
const { authenticate, authorize } = require('../middleware/auth');
const { validateOrder, validateObjectId, validatePagination } = require('../utils/validation');

const router = express.Router();

// Customer routes
router.post('/', authenticate, validateOrder, createOrder);
router.get('/', authenticate, validatePagination, getOrders);
router.get('/:id', authenticate, validateObjectId, getOrder);
router.patch('/:id/cancel', authenticate, validateObjectId, cancelOrder);

// Admin routes
router.get('/admin/all', authenticate, authorize('admin'), validatePagination, getAllOrders);
router.patch('/admin/:id/status', authenticate, authorize('admin'), validateObjectId, updateOrderStatus);

module.exports = router;