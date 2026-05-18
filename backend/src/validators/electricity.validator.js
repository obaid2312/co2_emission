const { body } = require('express-validator');

const calculateRules = [
  body('username')
    .exists().withMessage('username is required')
    .bail()
    .isString().trim().notEmpty().withMessage('username cannot be empty')
    .isLength({ max: 60 }).withMessage('username must be ≤ 60 chars'),
  body('factoryName')
    .optional({ nullable: true })
    .isString().trim()
    .isLength({ max: 100 }).withMessage('factoryName must be ≤ 100 chars'),
  body('unitsConsumed')
    .exists().withMessage('unitsConsumed is required')
    .bail()
    .isFloat({ min: 0, max: 1_000_000 }).withMessage('unitsConsumed must be a non-negative number'),
  body('hoursWithoutElectricity')
    .exists().withMessage('hoursWithoutElectricity is required')
    .bail()
    .isFloat({ min: 0, max: 24 * 365 }).withMessage('hoursWithoutElectricity must be a non-negative number'),
  body('image')
    .exists().withMessage('image is required').bail()
    .isString().withMessage('image must be a base64 data URL').bail()
    .matches(/^data:image\/(png|jpe?g|webp);base64,/i).withMessage('image must be a PNG/JPEG/WebP data URL').bail()
    .isLength({ max: 300_000 }).withMessage('image is too large (max ~200 KB after compression)'),
];

module.exports = { calculateRules };
