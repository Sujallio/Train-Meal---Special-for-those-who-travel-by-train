/**
 * Stations Routes
 */

const express = require('express');
const router = express.Router();
const {
  getStations,
  getStationById,
  createStation,
  updateStation
} = require('../controllers/stationController');

router.get('/', getStations);
router.post('/', createStation);
router.get('/:id', getStationById);
router.put('/:id', updateStation);

module.exports = router;
