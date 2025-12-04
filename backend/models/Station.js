const mongoose = require("mongoose");

const stationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },   // city/area
  address: { type: String, required: true },
  connectorType: { type: String, required: true }, // e.g. "CCS2"
  pricePerKwh: { type: Number, required: true },
  totalPoints: { type: Number, default: 1 },
  availableSlots: [String]  // ["09:00-10:00", "10:00-11:00", ...]
});

module.exports = mongoose.model("Station", stationSchema);
