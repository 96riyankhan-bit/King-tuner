const mongoose = require('mongoose');

const tuningProfileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' },
  type: { type: String, enum: ['Stock', 'Performance', 'Extreme'], default: 'Performance' },
  boost: Number,
  horsepower: Number,
  torque: Number,
  fuelEfficiency: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TuningProfile', tuningProfileSchema);