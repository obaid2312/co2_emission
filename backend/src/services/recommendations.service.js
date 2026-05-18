function electricityTips(payload, co2Saved) {
  const { unitsConsumed = 0, hoursWithoutElectricity = 0 } = payload;
  const tips = [];

  tips.push({
    icon: 'leaf',
    title: 'Great start on conservation',
    body: `You prevented approximately ${co2Saved.toFixed(3)} kg of CO₂ from entering the atmosphere. Every kilowatt counts.`,
  });

  if (unitsConsumed >= 300) {
    tips.push({
      icon: 'bolt',
      title: 'Audit high-draw appliances',
      body: 'Your usage is on the higher end. Identify the top 3 power-hungry appliances (AC, geyser, refrigerator) and run them off-peak.',
    });
  } else if (unitsConsumed >= 100) {
    tips.push({
      icon: 'bulb',
      title: 'Switch to LED lighting',
      body: 'Replacing incandescent bulbs with LEDs can cut lighting energy use by up to 80%. A quick win for households and small factories.',
    });
  } else {
    tips.push({
      icon: 'bulb',
      title: 'Keep the streak going',
      body: 'Your consumption is already modest. Maintain phantom-load discipline: unplug chargers and switch off power strips overnight.',
    });
  }

  if (hoursWithoutElectricity >= 6) {
    tips.push({
      icon: 'sun',
      title: 'You are solar-ready',
      body: 'Going this long without grid power is a strong signal that a 1–3 kW rooftop solar setup would pay back fast in Rajasthan’s sunlight.',
    });
  } else if (hoursWithoutElectricity >= 2) {
    tips.push({
      icon: 'clock',
      title: 'Stretch the off-grid window',
      body: 'Push your daily off-grid hours by 30 minutes. Shifting cooking or laundry to natural-light hours compounds quickly.',
    });
  }

  tips.push({
    icon: 'recycle',
    title: 'Star-rated appliances',
    body: 'When replacing equipment, choose 5-star BEE-rated models. The lifetime savings dwarf the upfront premium.',
  });

  return tips.slice(0, 5);
}

function vehicleTips(payload, co2Saved) {
  const { kilometersTravelled = 0, vehicleType, fuelType } = payload;
  const tips = [];

  tips.push({
    icon: 'leaf',
    title: 'Cleaner kilometres logged',
    body: `By optimising this trip you avoided about ${co2Saved.toFixed(3)} kg of CO₂. Sustained over a year, that is a measurable dent in your footprint.`,
  });

  if (vehicleType === '4-wheeler' && fuelType === 'diesel') {
    tips.push({
      icon: 'car',
      title: 'Consider hybrid or EV for next upgrade',
      body: 'Diesel emits ~16% more CO₂ per litre than petrol. A petrol-hybrid or BEV would significantly drop your per-km emissions.',
    });
  }

  if (vehicleType === '4-wheeler' && fuelType === 'petrol') {
    tips.push({
      icon: 'bus',
      title: 'Try public transit twice a week',
      body: 'Swapping just two car commutes for a bus or metro ride per week typically cuts personal transport emissions by 20–30%.',
    });
  }

  if (vehicleType === '2-wheeler') {
    tips.push({
      icon: 'bicycle',
      title: 'Short hops on a cycle',
      body: 'For trips under 3 km, walking or cycling produces zero tailpipe emissions and stays faster than two-wheelers in traffic.',
    });
  }

  if (kilometersTravelled >= 100) {
    tips.push({
      icon: 'gauge',
      title: 'Steady speeds save fuel',
      body: 'Cruising between 55–70 km/h on highways and avoiding hard acceleration can improve fuel economy by 15–20%.',
    });
  } else if (kilometersTravelled >= 30) {
    tips.push({
      icon: 'users',
      title: 'Carpool the regular route',
      body: 'Pairing up with even one colleague on your daily commute halves the per-person CO₂ footprint for that trip.',
    });
  }

  tips.push({
    icon: 'tyre',
    title: 'Check tyre pressure monthly',
    body: 'Under-inflated tyres can drop mileage by up to 10%. A 60-second check at the petrol pump pays for itself.',
  });

  return tips.slice(0, 5);
}

function getRecommendations(type, payload, co2Saved) {
  if (type === 'electricity') return electricityTips(payload, co2Saved);
  if (type === 'vehicle') return vehicleTips(payload, co2Saved);
  return [];
}

module.exports = { getRecommendations };
