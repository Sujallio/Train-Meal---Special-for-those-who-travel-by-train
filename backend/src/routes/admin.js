/**
 * Admin Routes
 */

const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getRestaurants,
  approveRestaurant,
  suspendRestaurant,
  getUsers,
  getAnalytics
} = require('../controllers/adminController');

router.get('/stats', getDashboardStats);
router.get('/restaurants', getRestaurants);
router.post('/restaurants/:id/approve', approveRestaurant);
router.post('/restaurants/:id/suspend', suspendRestaurant);
router.get('/users', getUsers);
router.get('/analytics', getAnalytics);

module.exports = router;
