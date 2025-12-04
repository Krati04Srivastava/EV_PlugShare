// backend/routes/authRoutes.js
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Owner = require("../models/Owner");
const Station = require("../models/Station");   // <-- add this

const router = express.Router();

router.post("/register/:role", async (req, res) => {
  const { role } = req.params;
  if (!["user", "owner"].includes(role)) {
    return res.status(400).json({ error: "Invalid role" });
  }

  try {
    const hashed = await bcrypt.hash(req.body.password, 10);

    if (role === "user") {
      const { name, email, password, phone, vehicleType } = req.body;
      await User.create({
        name,
        email,
        password: hashed,
        phone,
        vehicleType
      });
    } else {
      const {
        stationName,
        location,
        ownerName,
        phone,
        email,
        password
      } = req.body;

      // 1) save owner in owners collection
      const owner = await Owner.create({
        stationName,
        location,
        ownerName,
        phone,
        email,
        password: hashed
      });

      // 2) also create station in stations collection
      await Station.create({
        name: stationName,
        location: location,
        address: location,          // or a separate address field if you add it
        connectorType: "CCS2",      // or default; you can extend form later
        pricePerKwh: 18,            // default value; or take from form
        totalPoints: 1,
        owner: owner._id            // optional: reference back to owner
      });
    }

    res.json({ message: "Registered successfully!" });
  } catch (e) {
    res.status(400).json({ error: "Email already exists!" });
  }
});
router.post("/login/:role", async (req, res) => {
  const { role } = req.params;
  const { email, password } = req.body;

  // owners use Owner model, users use User model
  const Model = role === "owner" ? Owner : User;

  const user = await Model.findOne({ email });
  if (!user) return res.status(400).json({ error: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ error: "Wrong password" });

  const token = jwt.sign({ id: user._id, role }, "secret123");
  const name = role === "owner" ? user.ownerName : user.name;

  res.json({
    token,
    user: { id: user._id, name, email: user.email, role }
  });
});
module.exports = router;
