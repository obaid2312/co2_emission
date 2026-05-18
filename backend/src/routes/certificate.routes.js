const express = require('express');
const ctrl = require('../controllers/certificate.controller');

const router = express.Router();
router.get('/:id', ctrl.getCertificate);

module.exports = router;
