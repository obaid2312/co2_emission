const { validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');

function runValidators(validators) {
  return async (req, res, next) => {
    await Promise.all(validators.map((v) => v.run(req)));
    const result = validationResult(req);
    if (result.isEmpty()) return next();
    const errors = result.array().map(({ path, msg }) => ({ field: path, message: msg }));
    return next(ApiError.badRequest('Validation failed', errors));
  };
}

module.exports = runValidators;
