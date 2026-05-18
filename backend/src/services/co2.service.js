const ELECTRICITY_FACTOR = 0.001134;

function round4(n) {
  return Math.round(n * 10000) / 10000;
}

function electricityCO2({ unitsConsumed, hoursWithoutElectricity }) {
  const co2 = unitsConsumed * hoursWithoutElectricity * ELECTRICITY_FACTOR;
  return round4(co2);
}

function vehicleCO2({ kilometersTravelled, vehicleType, fuelType }) {
  const km = Number(kilometersTravelled);
  let co2 = 0;

  if (vehicleType === '2-wheeler') {
    co2 = (km / 35) * 2.31;
  } else if (vehicleType === '4-wheeler' && fuelType === 'petrol') {
    co2 = (km / 13) * 2.31;
  } else if (vehicleType === '4-wheeler' && fuelType === 'diesel') {
    co2 = (km / 15) * 2.68;
  }

  return round4(co2);
}

module.exports = {
  electricityCO2,
  vehicleCO2,
  ELECTRICITY_FACTOR,
};
