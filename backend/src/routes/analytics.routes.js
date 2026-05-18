const express = require('express');
const ctrl = require('../controllers/analytics.controller');

const router = express.Router();
router.get('/', ctrl.getAnalytics);

module.exports = router;
