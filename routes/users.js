const express = require('express');
const {
  updateProfile,
  addAddress,
  updateAddress,
  deleteAddress,
  changePassword,
  getAllUsers,
  updateUserStatus
} = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');
const { validateObjectId, validatePagination } = require('../utils/validation');
const upload = require('../middleware/upload');

const router = express.Router();

// Protected user routes
router.put('/profile', authenticate, upload.single('avatar'), updateProfile);
router.post('/addresses', authenticate, addAddress);
router.put('/addresses/:addressId', authenticate, updateAddress);
router.delete('/addresses/:addressId', authenticate, deleteAddress);
router.put('/change-password', authenticate, changePassword);

// Admin routes
router.get('/admin/all', authenticate, authorize('admin'), validatePagination, getAllUsers);
router.patch('/admin/:id/status', authenticate, authorize('admin'), validateObjectId, updateUserStatus);

module.exports = router;