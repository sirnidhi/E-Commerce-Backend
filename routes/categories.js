const express = require('express');
const {
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');
const { authenticate, authorize } = require('../middleware/auth');
const { validateCategory, validateObjectId } = require('../utils/validation');
const upload = require('../middleware/upload');

const router = express.Router();

// Public routes
router.get('/', getCategories);
router.get('/:id', validateObjectId, getCategory);

// Admin only routes
router.post('/', 
  authenticate, 
  authorize('admin'), 
  upload.single('categoryImage'), 
  validateCategory, 
  createCategory
);

router.put('/:id', 
  authenticate, 
  authorize('admin'), 
  validateObjectId,
  upload.single('categoryImage'), 
  updateCategory
);

router.delete('/:id', 
  authenticate, 
  authorize('admin'), 
  validateObjectId, 
  deleteCategory
);

module.exports = router;