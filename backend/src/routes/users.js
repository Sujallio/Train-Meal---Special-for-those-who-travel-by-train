/**
 * User Routes
 */

const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  updatePassword,
  getUserById,
  updateUser,
  disableUser
} = require('../controllers/userController');

// Profile routes (self)
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.put('/password', updatePassword);

// Admin user management routes
router.get('/:id', getUserById);
router.put('/:id', updateUser);
router.post('/:id/disable', disableUser);

module.exports = router;
