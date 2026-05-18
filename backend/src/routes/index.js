const express = require('express');

const electricity = require('./electricity.routes');
const vehicle = require('./vehicle.routes');
const analytics = require('./analytics.routes');
const leaderboard = require('./leaderboard.routes');
const reports = require('./report.routes');
const certificates = require('./certificate.routes');

const router = express.Router();

router.get('/health', (req, res) => res.json({ ok: true, service: 'rspcb-co2-backend', time: new Date().toISOString() }));

router.use('/electricity', electricity);
router.use('/vehicle', vehicle);
router.use('/analytics', analytics);
router.use('/leaderboard', leaderboard);
router.use('/reports', reports);
router.use('/certificates', certificates);

module.exports = router;
