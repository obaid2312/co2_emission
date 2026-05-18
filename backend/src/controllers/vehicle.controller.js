const VehicleCalculation = require('../models/VehicleCalculation');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { vehicleCO2 } = require('../services/co2.service');
const { getRecommendations } = require('../services/recommendations.service');

exports.calculate = asyncHandler(async (req, res) => {
  const { username, factoryName = '', kilometersTravelled, vehicleType, image } = req.body;
  let { fuelType } = req.body;

  if (vehicleType === '2-wheeler') fuelType = 'petrol';

  const co2Saved = vehicleCO2({ kilometersTravelled, vehicleType, fuelType });
  const doc = await VehicleCalculation.create({
    username,
    factoryName,
    kilometersTravelled,
    vehicleType,
    fuelType,
    co2Saved,
    image,
  });

  const recommendations = getRecommendations(
    'vehicle',
    { kilometersTravelled, vehicleType, fuelType },
    co2Saved
  );

  const fuelComparison =
    vehicleType === '4-wheeler' && fuelType === 'diesel'
      ? 'Diesel emits ~16% more CO₂ per litre than petrol — a cleaner fuel or EV would amplify your savings.'
      : vehicleType === '4-wheeler'
      ? 'Petrol is cleaner than diesel per litre, but a hybrid or EV would cut emissions further.'
      : 'Two-wheelers are among the most efficient personal transport — pair with cycling for short trips.';

  res.status(201).json({
    success: true,
    data: {
      calculation: doc,
      recommendations,
      message: 'Cleaner kilometres add up — thank you for choosing sustainable transport.',
      fuelComparison,
    },
  });
});

exports.list = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));
  const search = (req.query.search || '').trim();

  const filter = {};
  if (search) {
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const rx = new RegExp(escaped, 'i');
    filter.$or = [{ username: rx }, { factoryName: rx }];
  }

  const [items, total] = await Promise.all([
    VehicleCalculation.find(filter)
      .select('-image')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    VehicleCalculation.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: items,
    meta: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

exports.getById = asyncHandler(async (req, res) => {
  const doc = await VehicleCalculation.findById(req.params.id).lean();
  if (!doc) throw ApiError.notFound('Calculation not found');
  res.json({ success: true, data: doc });
});
