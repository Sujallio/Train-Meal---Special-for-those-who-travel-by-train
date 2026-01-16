/**
 * Restaurants Routes
 */

const express = require('express');
const router = express.Router();
const {
  getRestaurants,
  getRestaurantById,
  updateRestaurant,
  getStats
} = require('../controllers/restaurantController');

router.get('/', getRestaurants);
router.get('/:id', getRestaurantById);
router.put('/:id', updateRestaurant);
router.get('/:id/stats', getStats);

module.exports = router;
