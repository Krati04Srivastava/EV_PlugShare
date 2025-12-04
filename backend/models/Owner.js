// backend/models/Owner.js
const mongoose = require("mongoose");

const ownerSchema = new mongoose.Schema({
  stationName: { type: String, required: true },
  location: { type: String, required: true },
  ownerName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true }
});

module.exports = mongoose.model("Owner", ownerSchema); // collection: owners
