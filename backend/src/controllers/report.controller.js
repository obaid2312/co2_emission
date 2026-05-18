const mongoose = require('mongoose');
const ElectricityCalculation = require('../models/ElectricityCalculation');
const VehicleCalculation = require('../models/VehicleCalculation');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { getRecommendations } = require('../services/recommendations.service');
const { streamReport } = require('../services/pdf.service');

exports.getPdfReport = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const type = (req.query.type || 'electricity').toLowerCase();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw ApiError.badRequest('Invalid record id');
  }
  if (!['electricity', 'vehicle'].includes(type)) {
    throw ApiError.badRequest('type must be electricity or vehicle');
  }

  const Model = type === 'electricity' ? ElectricityCalculation : VehicleCalculation;
  const record = await Model.findById(id).lean();
  if (!record) throw ApiError.notFound('Record not found');

  const payload =
    type === 'electricity'
      ? { unitsConsumed: record.unitsConsumed, hoursWithoutElectricity: record.hoursWithoutElectricity }
      : { kilometersTravelled: record.kilometersTravelled, vehicleType: record.vehicleType, fuelType: record.fuelType };

  const recommendations = getRecommendations(type, payload, record.co2Saved);

  streamReport(res, { type, record, recommendations });
});
