// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  role: { type: String, enum: ["user", "owner"], required: true },
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },

  // user-only
  phone: String,
  vehicleType: String,

  
});

module.exports = mongoose.model("User", userSchema);
