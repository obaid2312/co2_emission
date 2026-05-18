const express = require('express');
const ctrl = require('../controllers/report.controller');

const router = express.Router();
router.get('/pdf/:id', ctrl.getPdfReport);

module.exports = router;
