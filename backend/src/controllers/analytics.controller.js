const ElectricityCalculation = require('../models/ElectricityCalculation');
const VehicleCalculation = require('../models/VehicleCalculation');
const asyncHandler = require('../utils/asyncHandler');

function startOfMonth(d, offset = 0) {
  const date = new Date(d.getFullYear(), d.getMonth() + offset, 1);
  date.setHours(0, 0, 0, 0);
  return date;
}

function monthLabel(date) {
  return date.toLocaleString('en-IN', { month: 'short', year: '2-digit' });
}

exports.getAnalytics = asyncHandler(async (req, res) => {
  const now = new Date();
  const startOfThisMonth = startOfMonth(now);
  const startOfPrevMonth = startOfMonth(now, -1);
  const twelveMonthsAgo = startOfMonth(now, -11);
  const thirtyDaysAgo = new Date(now);
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 29);
  thirtyDaysAgo.setHours(0, 0, 0, 0);

  const [
    elecAgg,
    vehAgg,
    elecUsers,
    vehUsers,
    elecMonthly,
    vehMonthly,
    elecTrend,
    vehTrend,
    vehPieAgg,
    topContribAgg,
    elecGrowth,
    vehGrowth,
  ] = await Promise.all([
    ElectricityCalculation.aggregate([
      { $group: { _id: null, total: { $sum: '$co2Saved' }, count: { $sum: 1 } } },
    ]),
    VehicleCalculation.aggregate([
      { $group: { _id: null, total: { $sum: '$co2Saved' }, count: { $sum: 1 } } },
    ]),
    ElectricityCalculation.distinct('username'),
    VehicleCalculation.distinct('username'),
    ElectricityCalculation.aggregate([
      { $match: { createdAt: { $gte: twelveMonthsAgo } } },
      {
        $group: {
          _id: { y: { $year: '$createdAt' }, m: { $month: '$createdAt' } },
          electricity: { $sum: '$co2Saved' },
        },
      },
    ]),
    VehicleCalculation.aggregate([
      { $match: { createdAt: { $gte: twelveMonthsAgo } } },
      {
        $group: {
          _id: { y: { $year: '$createdAt' }, m: { $month: '$createdAt' } },
          vehicle: { $sum: '$co2Saved' },
        },
      },
    ]),
    ElectricityCalculation.aggregate([
      { $match: { createdAt: { $gte: thirtyDaysAgo } } },
      {
        $group: {
          _id: { y: { $year: '$createdAt' }, m: { $month: '$createdAt' }, d: { $dayOfMonth: '$createdAt' } },
          electricity: { $sum: '$co2Saved' },
        },
      },
    ]),
    VehicleCalculation.aggregate([
      { $match: { createdAt: { $gte: thirtyDaysAgo } } },
      {
        $group: {
          _id: { y: { $year: '$createdAt' }, m: { $month: '$createdAt' }, d: { $dayOfMonth: '$createdAt' } },
          vehicle: { $sum: '$co2Saved' },
        },
      },
    ]),
    VehicleCalculation.aggregate([
      { $group: { _id: '$fuelType', total: { $sum: '$co2Saved' } } },
    ]),
    ElectricityCalculation.aggregate([
      { $project: { username: 1, co2Saved: 1 } },
      {
        $unionWith: {
          coll: 'vehiclecalculations',
          pipeline: [{ $project: { username: 1, co2Saved: 1 } }],
        },
      },
      { $group: { _id: '$username', total: { $sum: '$co2Saved' } } },
      { $sort: { total: -1 } },
      { $limit: 10 },
    ]),
    Promise.all([
      ElectricityCalculation.aggregate([
        { $match: { createdAt: { $gte: startOfThisMonth } } },
        { $group: { _id: null, total: { $sum: '$co2Saved' } } },
      ]),
      ElectricityCalculation.aggregate([
        { $match: { createdAt: { $gte: startOfPrevMonth, $lt: startOfThisMonth } } },
        { $group: { _id: null, total: { $sum: '$co2Saved' } } },
      ]),
    ]),
    Promise.all([
      VehicleCalculation.aggregate([
        { $match: { createdAt: { $gte: startOfThisMonth } } },
        { $group: { _id: null, total: { $sum: '$co2Saved' } } },
      ]),
      VehicleCalculation.aggregate([
        { $match: { createdAt: { $gte: startOfPrevMonth, $lt: startOfThisMonth } } },
        { $group: { _id: null, total: { $sum: '$co2Saved' } } },
      ]),
    ]),
  ]);

  const electricityTotal = elecAgg[0]?.total || 0;
  const vehicleTotal = vehAgg[0]?.total || 0;
  const electricityCount = elecAgg[0]?.count || 0;
  const vehicleCount = vehAgg[0]?.count || 0;
  const distinctUsers = new Set([...elecUsers, ...vehUsers]).size;

  // Build last 12 month series
  const monthly = [];
  const monthlyMap = new Map();
  for (const row of elecMonthly) {
    const key = `${row._id.y}-${row._id.m}`;
    monthlyMap.set(key, { electricity: row.electricity, vehicle: 0 });
  }
  for (const row of vehMonthly) {
    const key = `${row._id.y}-${row._id.m}`;
    const existing = monthlyMap.get(key) || { electricity: 0, vehicle: 0 };
    existing.vehicle = row.vehicle;
    monthlyMap.set(key, existing);
  }
  for (let i = 0; i < 12; i++) {
    const d = startOfMonth(now, i - 11);
    const key = `${d.getFullYear()}-${d.getMonth() + 1}`;
    const entry = monthlyMap.get(key) || { electricity: 0, vehicle: 0 };
    monthly.push({
      month: monthLabel(d),
      electricity: +entry.electricity.toFixed(3),
      vehicle: +entry.vehicle.toFixed(3),
      total: +(entry.electricity + entry.vehicle).toFixed(3),
    });
  }

  // Last 30-day trend
  const trendMap = new Map();
  const dateKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  for (const row of elecTrend) {
    const k = `${row._id.y}-${row._id.m}-${row._id.d}`;
    trendMap.set(k, { electricity: row.electricity, vehicle: 0 });
  }
  for (const row of vehTrend) {
    const k = `${row._id.y}-${row._id.m}-${row._id.d}`;
    const existing = trendMap.get(k) || { electricity: 0, vehicle: 0 };
    existing.vehicle = row.vehicle;
    trendMap.set(k, existing);
  }
  const trend = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    d.setHours(0, 0, 0, 0);
    const entry = trendMap.get(dateKey(d)) || { electricity: 0, vehicle: 0 };
    trend.push({
      date: d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
      electricity: +entry.electricity.toFixed(3),
      vehicle: +entry.vehicle.toFixed(3),
      total: +(entry.electricity + entry.vehicle).toFixed(3),
    });
  }

  // Pie by source
  const petrolTotal = vehPieAgg.find((r) => r._id === 'petrol')?.total || 0;
  const dieselTotal = vehPieAgg.find((r) => r._id === 'diesel')?.total || 0;
  const pieBySource = [
    { name: 'Electricity', value: +electricityTotal.toFixed(3) },
    { name: 'Petrol Vehicle', value: +petrolTotal.toFixed(3) },
    { name: 'Diesel Vehicle', value: +dieselTotal.toFixed(3) },
  ];

  // Top contributors
  const topContributors = topContribAgg.map((row) => ({
    username: row._id,
    total: +row.total.toFixed(3),
  }));

  // Monthly growth %
  const elecThis = elecGrowth[0][0]?.total || 0;
  const elecPrev = elecGrowth[1][0]?.total || 0;
  const vehThis = vehGrowth[0][0]?.total || 0;
  const vehPrev = vehGrowth[1][0]?.total || 0;
  const thisMonth = elecThis + vehThis;
  const prevMonth = elecPrev + vehPrev;
  const monthlyGrowth = prevMonth === 0
    ? (thisMonth > 0 ? 100 : 0)
    : +(((thisMonth - prevMonth) / prevMonth) * 100).toFixed(1);

  res.json({
    success: true,
    data: {
      totals: {
        totalCo2Saved: +(electricityTotal + vehicleTotal).toFixed(3),
        electricityCo2: +electricityTotal.toFixed(3),
        vehicleCo2: +vehicleTotal.toFixed(3),
        submissions: electricityCount + vehicleCount,
        users: distinctUsers,
        monthlyGrowth,
      },
      monthly,
      trend,
      pieBySource,
      topContributors,
    },
  });
});
