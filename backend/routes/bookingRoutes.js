// // routes/bookingRoutes.js
// const express = require("express");
// const Booking = require("../models/Booking");
// const router = express.Router();

// router.post("/", async (req, res) => {
//   try{console.log("Booking request body:", req.body);}catch{}
//   const booking = await Booking.create(req.body);
//   res.json({ message: "Booking created", booking });
// } catch (error) {
//   console.error("Error creating booking:", err);
//   res.status(400).json({error:error.message});
// }
// });

// router.get("/", async (req, res) => {
//   const bookings = await Booking.find();
//   res.json(bookings);
// });



// module.exports = router;
// routes/bookingRoutes.js
const express = require("express");
const Booking = require("../models/Booking");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    console.log("Booking request body:", req.body);
    const booking = await Booking.create(req.body);
    res.json({ message: "Booking created", booking });
  } catch (error) {
    console.error("Error creating booking:", error);
    res.status(400).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
