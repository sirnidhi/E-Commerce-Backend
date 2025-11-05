const { body, query, param, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      message: 'Validation failed',
      errors: errors.array() 
    });
  }
  next();
};

// Auth validations
const validateSignup = [
  body('firstName').isLength({ min: 2, max: 50 }).trim().withMessage('First name must be 2-50 characters'),
  body('lastName').isLength({ min: 2, max: 50 }).trim().withMessage('Last name must be 2-50 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone').optional().isMobilePhone().withMessage('Please provide a valid phone number'),
  handleValidationErrors
];

const validateLogin = [
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors
];

// Product validations
const validateProduct = [
  body('name').isLength({ min: 1, max: 200 }).trim().withMessage('Product name is required and must be under 200 characters'),
  body('description').isLength({ min: 1, max: 2000 }).withMessage('Description is required and must be under 2000 characters'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('sku').isLength({ min: 1 }).trim().withMessage('SKU is required'),
  body('category').isMongoId().withMessage('Valid category ID is required'),
  body('inventory.quantity').isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
  handleValidationErrors
];

// Category validations
const validateCategory = [
  body('name').isLength({ min: 1, max: 100 }).trim().withMessage('Category name is required and must be under 100 characters'),
  body('description').optional().isLength({ max: 500 }).withMessage('Description must be under 500 characters'),
  body('parentCategory').optional().isMongoId().withMessage('Parent category must be a valid ID'),
  handleValidationErrors
];

// Cart validations
const validateCartItem = [
  body('productId').isMongoId().withMessage('Valid product ID is required'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  handleValidationErrors
];

// Order validations
const validateOrder = [
  body('shippingAddress.firstName').notEmpty().withMessage('First name is required'),
  body('shippingAddress.lastName').notEmpty().withMessage('Last name is required'),
  body('shippingAddress.street').notEmpty().withMessage('Street address is required'),
  body('shippingAddress.city').notEmpty().withMessage('City is required'),
  body('shippingAddress.zipCode').notEmpty().withMessage('Zip code is required'),
  body('shippingAddress.country').notEmpty().withMessage('Country is required'),
  body('paymentMethod').isIn(['stripe', 'razorpay', 'cod']).withMessage('Invalid payment method'),
  handleValidationErrors
];

// Query validations
const validatePagination = [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  handleValidationErrors
];

const validateProductQuery = [
  query('category').optional().isMongoId().withMessage('Category must be a valid ID'),
  query('minPrice').optional().isFloat({ min: 0 }).withMessage('Min price must be non-negative'),
  query('maxPrice').optional().isFloat({ min: 0 }).withMessage('Max price must be non-negative'),
  query('sortBy').optional().isIn(['price', 'name', 'createdAt', 'ratings.average']).withMessage('Invalid sort field'),
  query('sortOrder').optional().isIn(['asc', 'desc']).withMessage('Sort order must be asc or desc'),
  handleValidationErrors
];

// ID validations
const validateObjectId = [
  param('id').isMongoId().withMessage('Invalid ID format'),
  handleValidationErrors
];

module.exports = {
  validateSignup,
  validateLogin,
  validateProduct,
  validateCategory,
  validateCartItem,
  validateOrder,
  validatePagination,
  validateProductQuery,
  validateObjectId,
  handleValidationErrors
};