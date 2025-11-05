const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Razorpay = require('razorpay');
const Order = require('../models/Order');

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Stripe Payment Intent
const createStripePaymentIntent = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findOne({ 
      _id: orderId, 
      user: req.user.id 
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.paymentInfo.paymentStatus === 'completed') {
      return res.status(400).json({ message: 'Order already paid' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(order.pricing.total * 100), // Convert to cents
      currency: 'usd',
      metadata: {
        orderId: order._id.toString(),
        userId: req.user.id
      }
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Razorpay Order Creation
const createRazorpayOrder = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findOne({ 
      _id: orderId, 
      user: req.user.id 
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.paymentInfo.paymentStatus === 'completed') {
      return res.status(400).json({ message: 'Order already paid' });
    }

    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(order.pricing.total * 100), // Convert to paise
      currency: 'INR',
      receipt: order.orderNumber,
      notes: {
        orderId: order._id.toString(),
        userId: req.user.id
      }
    });

    res.json({
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Verify Stripe Payment
const verifyStripePayment = async (req, res) => {
  try {
    const { paymentIntentId, orderId } = req.body;

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status === 'succeeded') {
      const order = await Order.findById(orderId);
      if (order) {
        order.paymentInfo.paymentStatus = 'completed';
        order.paymentInfo.transactionId = paymentIntentId;
        order.orderStatus = 'confirmed';
        order.statusHistory.push({
          status: 'confirmed',
          note: 'Payment completed via Stripe'
        });
        await order.save();

        res.json({
          message: 'Payment verified successfully',
          order
        });
      } else {
        res.status(404).json({ message: 'Order not found' });
      }
    } else {
      res.status(400).json({ message: 'Payment not completed' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Verify Razorpay Payment
const verifyRazorpayPayment = async (req, res) => {
  try {
    const { 
      razorpay_order_id, 
      razorpay_payment_id, 
      razorpay_signature,
      orderId 
    } = req.body;

    const crypto = require('crypto');
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature === razorpay_signature) {
      const order = await Order.findById(orderId);
      if (order) {
        order.paymentInfo.paymentStatus = 'completed';
        order.paymentInfo.transactionId = razorpay_payment_id;
        order.orderStatus = 'confirmed';
        order.statusHistory.push({
          status: 'confirmed',
          note: 'Payment completed via Razorpay'
        });
        await order.save();

        res.json({
          message: 'Payment verified successfully',
          order
        });
      } else {
        res.status(404).json({ message: 'Order not found' });
      }
    } else {
      res.status(400).json({ message: 'Invalid payment signature' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Stripe Webhook Handler
const handleStripeWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.log(`Webhook signature verification failed.`, err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      const orderId = paymentIntent.metadata.orderId;
      
      if (orderId) {
        const order = await Order.findById(orderId);
        if (order && order.paymentInfo.paymentStatus !== 'completed') {
          order.paymentInfo.paymentStatus = 'completed';
          order.paymentInfo.transactionId = paymentIntent.id;
          order.orderStatus = 'confirmed';
          order.statusHistory.push({
            status: 'confirmed',
            note: 'Payment completed via Stripe webhook'
          });
          await order.save();
        }
      }
      break;
    
    case 'payment_intent.payment_failed':
      const failedPayment = event.data.object;
      const failedOrderId = failedPayment.metadata.orderId;
      
      if (failedOrderId) {
        const order = await Order.findById(failedOrderId);
        if (order) {
          order.paymentInfo.paymentStatus = 'failed';
          order.statusHistory.push({
            status: 'pending',
            note: 'Payment failed'
          });
          await order.save();
        }
      }
      break;

    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
};

// Get Payment Methods
const getPaymentMethods = async (req, res) => {
  try {
    const methods = [];

    if (process.env.STRIPE_SECRET_KEY) {
      methods.push({
        id: 'stripe',
        name: 'Credit/Debit Card',
        description: 'Pay securely with your credit or debit card',
        enabled: true
      });
    }

    if (process.env.RAZORPAY_KEY_ID) {
      methods.push({
        id: 'razorpay',
        name: 'Razorpay',
        description: 'Pay with UPI, Net Banking, Cards & Wallets',
        enabled: true
      });
    }

    methods.push({
      id: 'cod',
      name: 'Cash on Delivery',
      description: 'Pay when you receive your order',
      enabled: true
    });

    res.json({ paymentMethods: methods });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createStripePaymentIntent,
  createRazorpayOrder,
  verifyStripePayment,
  verifyRazorpayPayment,
  handleStripeWebhook,
  getPaymentMethods
};