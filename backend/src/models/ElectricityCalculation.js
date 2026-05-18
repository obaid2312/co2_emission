const mongoose = require('mongoose');

const electricitySchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true, maxlength: 60 },
    factoryName: { type: String, trim: true, maxlength: 100, default: '' },
    unitsConsumed: { type: Number, required: true, min: 0 },
    hoursWithoutElectricity: { type: Number, required: true, min: 0 },
    co2Saved: { type: Number, required: true, min: 0 },
    image: { type: String, default: '' },
  },
  { timestamps: true }
);

electricitySchema.index({ co2Saved: -1 });
electricitySchema.index({ username: 1 });
electricitySchema.index({ createdAt: -1 });

module.exports = mongoose.model('ElectricityCalculation', electricitySchema);
