const express = require('express');
const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
  addReview
} = require('../controllers/productController');
const { authenticate, authorize, optionalAuth } = require('../middleware/auth');
const { validateProduct, validateObjectId, validatePagination, validateProductQuery } = require('../utils/validation');
const upload = require('../middleware/upload');

const router = express.Router();

// Public routes
router.get('/', validatePagination, validateProductQuery, getProducts);
router.get('/:id', validateObjectId, getProduct);

// Protected routes (customers)
router.post('/:id/reviews', authenticate, validateObjectId, addReview);

// Admin only routes
router.post('/', 
  authenticate, 
  authorize('admin'), 
  upload.array('productImages', 5), 
  validateProduct, 
  createProduct
);

router.put('/:id', 
  authenticate, 
  authorize('admin'), 
  validateObjectId,
  upload.array('productImages', 5), 
  updateProduct
);

router.delete('/:id', 
  authenticate, 
  authorize('admin'), 
  validateObjectId, 
  deleteProduct
);

module.exports = router;