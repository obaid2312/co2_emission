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
  body('kilometersTravelled')
    .exists().withMessage('kilometersTravelled is required')
    .bail()
    .isFloat({ min: 0, max: 1_000_000 }).withMessage('kilometersTravelled must be a non-negative number'),
  body('vehicleType')
    .exists().withMessage('vehicleType is required')
    .bail()
    .isIn(['2-wheeler', '4-wheeler']).withMessage('vehicleType must be 2-wheeler or 4-wheeler'),
  body('fuelType')
    .exists().withMessage('fuelType is required')
    .bail()
    .isIn(['petrol', 'diesel']).withMessage('fuelType must be petrol or diesel')
    .custom((value, { req }) => {
      if (req.body.vehicleType === '2-wheeler' && value !== 'petrol') {
        throw new Error('2-wheeler must use petrol');
      }
      return true;
    }),
  body('image')
    .exists().withMessage('image is required').bail()
    .isString().withMessage('image must be a base64 data URL').bail()
    .matches(/^data:image\/(png|jpe?g|webp);base64,/i).withMessage('image must be a PNG/JPEG/WebP data URL').bail()
    .isLength({ max: 300_000 }).withMessage('image is too large (max ~200 KB after compression)'),
];

module.exports = { calculateRules };
