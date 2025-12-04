const express = require("express");
const Station = require("../models/Station");
const router = express.Router();

// get with filters ?location=&connectorType=
router.get("/", async (req, res) => {
  const { location, connectorType } = req.query;
  const query = {};
  if (location) query.location = location;
  if (connectorType) query.connectorType = connectorType;

  const stations = await Station.find(query);
  res.json(stations);
});

// owner creates station (later add auth middleware and use req.user.id)
router.post("/", async (req, res) => {
  const data = req.body;
  const station = await Station.create(data);
  res.json(station);
});

module.exports = router;
