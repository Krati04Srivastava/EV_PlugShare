// // models/Booking.js
// const mongoose = require("mongoose");

// const bookingSchema = new mongoose.Schema({
//   stationName: String,
//   stationLocation: String,
//   userName: String,
//   payment: Number,          // or String if you store status
//   date: String,             // "2025-12-05"
//   time: String,             // "10:00-11:00"
//   createdAt: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model("Booking", bookingSchema);
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  stationName: String,
  stationLocation: String,
  userName: String,
  userEmail: String,   // new field
  payment: Number,
  date: String,
  time: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", bookingSchema);
