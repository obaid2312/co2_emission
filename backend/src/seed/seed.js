/* eslint-disable no-console */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const ElectricityCalculation = require('../models/ElectricityCalculation');
const VehicleCalculation = require('../models/VehicleCalculation');
const { electricityCO2, vehicleCO2 } = require('../services/co2.service');

const USERS = [
  { username: 'aarav.sharma', factoryName: 'Jaipur Textile Mills' },
  { username: 'isha.verma', factoryName: 'Pink City Foods' },
  { username: 'rohan.singh', factoryName: '' },
  { username: 'meera.kapoor', factoryName: 'Marwar Steel Works' },
  { username: 'kabir.joshi', factoryName: 'Udaipur Marble Co.' },
  { username: 'ananya.gupta', factoryName: 'Kota Industries' },
  { username: 'vihaan.patel', factoryName: '' },
  { username: 'saanvi.mehta', factoryName: 'Bikaner Power Solutions' },
  { username: 'aditya.rao', factoryName: 'Ajmer Eco Logistics' },
  { username: 'diya.chauhan', factoryName: '' },
];

function randomDateWithinMonths(n) {
  const now = Date.now();
  const past = now - n * 30 * 24 * 60 * 60 * 1000;
  return new Date(past + Math.random() * (now - past));
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

async function run() {
  await connectDB(process.env.MONGODB_URI);

  console.log('[seed] clearing existing collections…');
  await Promise.all([
    ElectricityCalculation.deleteMany({}),
    VehicleCalculation.deleteMany({}),
  ]);

  const electricityDocs = [];
  const vehicleDocs = [];

  for (let i = 0; i < 18; i++) {
    const user = pick(USERS);
    const unitsConsumed = +(40 + Math.random() * 460).toFixed(2);
    const hoursWithoutElectricity = +(0.5 + Math.random() * 9).toFixed(2);
    const co2Saved = electricityCO2({ unitsConsumed, hoursWithoutElectricity });
    electricityDocs.push({
      username: user.username,
      factoryName: user.factoryName,
      unitsConsumed,
      hoursWithoutElectricity,
      co2Saved,
      createdAt: randomDateWithinMonths(11),
      updatedAt: new Date(),
    });
  }

  for (let i = 0; i < 18; i++) {
    const user = pick(USERS);
    const vehicleType = Math.random() < 0.45 ? '2-wheeler' : '4-wheeler';
    let fuelType = 'petrol';
    if (vehicleType === '4-wheeler' && Math.random() < 0.5) fuelType = 'diesel';
    const kilometersTravelled = +(5 + Math.random() * 245).toFixed(2);
    const co2Saved = vehicleCO2({ kilometersTravelled, vehicleType, fuelType });
    vehicleDocs.push({
      username: user.username,
      factoryName: user.factoryName,
      kilometersTravelled,
      vehicleType,
      fuelType,
      co2Saved,
      createdAt: randomDateWithinMonths(11),
      updatedAt: new Date(),
    });
  }

  const [eIns, vIns] = await Promise.all([
    ElectricityCalculation.insertMany(electricityDocs),
    VehicleCalculation.insertMany(vehicleDocs),
  ]);

  console.log(`[seed] inserted ${eIns.length} electricity + ${vIns.length} vehicle records`);
  await mongoose.disconnect();
  console.log('[seed] done.');
  process.exit(0);
}

run().catch((err) => {
  console.error('[seed] failed:', err);
  process.exit(1);
});
