/**
 * Stations Routes
 */

const express = require('express');
const router = express.Router();
const {
  getStations,
  getStationById,
  createStation,
  updateStation,
  getStationRestaurants
} = require('../controllers/stationController');

router.get('/', getStations);
router.post('/', createStation);
router.get('/:id', getStationById);
router.put('/:id', updateStation);
router.get('/:id/restaurants', getStationRestaurants);

module.exports = router;
