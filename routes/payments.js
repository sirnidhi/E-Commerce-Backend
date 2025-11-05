const express = require('express');
const {
  createStripePaymentIntent,
  createRazorpayOrder,
  verifyStripePayment,
  verifyRazorpayPayment,
  handleStripeWebhook,
  getPaymentMethods
} = require('../controllers/paymentController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/methods', getPaymentMethods);
router.post('/stripe/webhook', express.raw({ type: 'application/json' }), handleStripeWebhook);

// Protected routes
router.post('/stripe/create-intent', authenticate, createStripePaymentIntent);
router.post('/stripe/verify', authenticate, verifyStripePayment);
router.post('/razorpay/create-order', authenticate, createRazorpayOrder);
router.post('/razorpay/verify', authenticate, verifyRazorpayPayment);

module.exports = router;