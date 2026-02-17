/**
 * Earnings Routes
 */

const express = require('express');
const router = express.Router();
const {
  getEarnings,
  getPayoutHistory,
  requestPayout,
  getTaxDetails,
  getEarningsTrends
} = require('../controllers/earningsController');

router.get('/', getEarnings);
router.get('/payout', getPayoutHistory);
router.post('/payout', requestPayout);
router.get('/tax', getTaxDetails);
router.get('/trends', getEarningsTrends);

module.exports = router;
