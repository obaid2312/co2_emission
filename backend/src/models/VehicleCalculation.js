const mongoose = require('mongoose');

const VEHICLE_TYPES = ['2-wheeler', '4-wheeler'];
const FUEL_TYPES = ['petrol', 'diesel'];

const vehicleSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true, maxlength: 60 },
    factoryName: { type: String, trim: true, maxlength: 100, default: '' },
    kilometersTravelled: { type: Number, required: true, min: 0 },
    vehicleType: { type: String, enum: VEHICLE_TYPES, required: true },
    fuelType: { type: String, enum: FUEL_TYPES, required: true },
    co2Saved: { type: Number, required: true, min: 0 },
    image: { type: String, default: '' },
  },
  { timestamps: true }
);

vehicleSchema.pre('validate', function (next) {
  if (this.vehicleType === '2-wheeler' && this.fuelType !== 'petrol') {
    return next(new Error('2-wheeler vehicles must use petrol'));
  }
  next();
});

vehicleSchema.index({ co2Saved: -1 });
vehicleSchema.index({ username: 1 });
vehicleSchema.index({ createdAt: -1 });

module.exports = mongoose.model('VehicleCalculation', vehicleSchema);
module.exports.VEHICLE_TYPES = VEHICLE_TYPES;
module.exports.FUEL_TYPES = FUEL_TYPES;
