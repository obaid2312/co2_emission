const ElectricityCalculation = require('../models/ElectricityCalculation');
const asyncHandler = require('../utils/asyncHandler');

exports.getLeaderboard = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
  const search = (req.query.search || '').trim();

  const pipeline = [
    {
      $project: {
        username: 1,
        factoryName: 1,
        createdAt: 1,
        electricity: '$co2Saved',
        petrolVehicle: { $literal: 0 },
        dieselVehicle: { $literal: 0 },
      },
    },
    {
      $unionWith: {
        coll: 'vehiclecalculations',
        pipeline: [
          {
            $project: {
              username: 1,
              factoryName: 1,
              createdAt: 1,
              electricity: { $literal: 0 },
              petrolVehicle: {
                $cond: [{ $eq: ['$fuelType', 'petrol'] }, '$co2Saved', 0],
              },
              dieselVehicle: {
                $cond: [{ $eq: ['$fuelType', 'diesel'] }, '$co2Saved', 0],
              },
            },
          },
        ],
      },
    },
    {
      $group: {
        _id: '$username',
        username: { $first: '$username' },
        factoryName: {
          $last: {
            $cond: [{ $and: [{ $ne: ['$factoryName', null] }, { $ne: ['$factoryName', ''] }] }, '$factoryName', '$$REMOVE'],
          },
        },
        electricity: { $sum: '$electricity' },
        petrolVehicle: { $sum: '$petrolVehicle' },
        dieselVehicle: { $sum: '$dieselVehicle' },
        lastUpdated: { $max: '$createdAt' },
      },
    },
    {
      $addFields: {
        totalCo2Saved: { $add: ['$electricity', '$petrolVehicle', '$dieselVehicle'] },
        category: {
          $switch: {
            branches: [
              {
                case: {
                  $and: [
                    { $gt: ['$electricity', 0] },
                    { $gt: [{ $add: ['$petrolVehicle', '$dieselVehicle'] }, 0] },
                  ],
                },
                then: 'Combined',
              },
              { case: { $gt: ['$electricity', 0] }, then: 'Electricity' },
            ],
            default: 'Vehicle',
          },
        },
      },
    },
  ];

  if (search) {
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const rx = new RegExp(escaped, 'i');
    pipeline.push({ $match: { $or: [{ username: rx }, { factoryName: rx }] } });
  }

  pipeline.push({ $sort: { totalCo2Saved: -1, lastUpdated: -1 } });

  const countPipeline = [...pipeline, { $count: 'total' }];
  pipeline.push({ $skip: (page - 1) * limit });
  pipeline.push({ $limit: limit });
  pipeline.push({
    $project: {
      _id: 0,
      username: 1,
      factoryName: { $ifNull: ['$factoryName', ''] },
      category: 1,
      electricity: { $round: ['$electricity', 4] },
      petrolVehicle: { $round: ['$petrolVehicle', 4] },
      dieselVehicle: { $round: ['$dieselVehicle', 4] },
      totalCo2Saved: { $round: ['$totalCo2Saved', 4] },
    },
  });

  const [rows, countResult] = await Promise.all([
    ElectricityCalculation.aggregate(pipeline),
    ElectricityCalculation.aggregate(countPipeline),
  ]);

  const total = countResult[0]?.total || 0;
  const ranked = rows.map((row, idx) => ({ rank: (page - 1) * limit + idx + 1, ...row }));

  res.json({
    success: true,
    data: ranked,
    meta: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});
