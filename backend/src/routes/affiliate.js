const express = require('express');
const router = express.Router();
const { authenticate, requireAffiliate, optionalAuth } = require('../middleware/auth');
const {
  trackClick,
  trackConversion,
  getAffiliateStats,
  getClickHistory,
} = require('../controllers/affiliateController');

router.post('/click', optionalAuth, trackClick);
router.post('/conversion', authenticate, requireAffiliate, trackConversion);
router.get('/stats', authenticate, requireAffiliate, getAffiliateStats);
router.get('/clicks', authenticate, requireAffiliate, getClickHistory);

module.exports = router;
