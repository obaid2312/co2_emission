const express = require('express');
const ctrl = require('../controllers/electricity.controller');
const validate = require('../middleware/validate');
const { calculateRules } = require('../validators/electricity.validator');
const { calculateLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/calculate', calculateLimiter, validate(calculateRules), ctrl.calculate);
router.get('/all', ctrl.list);
router.get('/:id', ctrl.getById);

module.exports = router;
