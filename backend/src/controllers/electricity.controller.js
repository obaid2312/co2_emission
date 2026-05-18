const ElectricityCalculation = require('../models/ElectricityCalculation');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { electricityCO2 } = require('../services/co2.service');
const { getRecommendations } = require('../services/recommendations.service');

exports.calculate = asyncHandler(async (req, res) => {
  const { username, factoryName = '', unitsConsumed, hoursWithoutElectricity, image } = req.body;

  const co2Saved = electricityCO2({ unitsConsumed, hoursWithoutElectricity });
  const doc = await ElectricityCalculation.create({
    username,
    factoryName,
    unitsConsumed,
    hoursWithoutElectricity,
    co2Saved,
    image,
  });

  const recommendations = getRecommendations('electricity', { unitsConsumed, hoursWithoutElectricity }, co2Saved);
  const message =
    co2Saved >= 1
      ? 'Outstanding contribution — every kg keeps Rajasthan’s skies cleaner.'
      : 'A small saving today, compounded daily, becomes a real change.';

  res.status(201).json({
    success: true,
    data: { calculation: doc, recommendations, message },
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
    ElectricityCalculation.find(filter)
      .select('-image')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    ElectricityCalculation.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: items,
    meta: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

exports.getById = asyncHandler(async (req, res) => {
  const doc = await ElectricityCalculation.findById(req.params.id).lean();
  if (!doc) throw ApiError.notFound('Calculation not found');
  res.json({ success: true, data: doc });
});
