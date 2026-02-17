/**
 * Restaurants Routes
 */

const express = require('express');
const router = express.Router();
const {
  getRestaurants,
  searchRestaurants,
  getRestaurantById,
  updateRestaurant,
  updateOperatingHours,
  getStats
} = require('../controllers/restaurantController');

router.get('/', getRestaurants);
router.get('/search', searchRestaurants);
router.get('/:id', getRestaurantById);
router.put('/:id', updateRestaurant);
router.put('/:id/operating-hours', updateOperatingHours);
router.get('/:id/stats', getStats);

module.exports = router;
