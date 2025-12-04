// // const express = require('express');
// // const router = express.Router();

// // router.post('/pay', async (req, res) => {
// //   // For real use, integrate with Razorpay, Stripe, etc.
// //   // Here, just pretend payment is received
// //   res.json({ success: true, message: 'Payment processed', details: req.body });
// // });

// // module.exports = router;
// // backend/routes/payment.js
// const express = require('express');
// const router = express.Router();
// const mongoose = require('mongoose');

// // Define a schema for storing booking + payment details
// const paymentSchema = new mongoose.Schema({
//   booking: {
//     stationId: String,
//     stationName: String,
//     location: String,
//     city: String,
//     name: String,
//     date: String,
//     time: String,
//     price: Number,
//   },
//   payment: {
//     cardNumber: String,
//     nameOnCard: String,
//     expiry: String,
//     cvv: String,
//     amount: Number,
//   },
//   createdAt: { type: Date, default: Date.now },
// });

// // Create model (re-use if already defined)
// const Payment =
//   mongoose.models.Payment || mongoose.model('Payment', paymentSchema);

// // POST /api/pay
// router.post('/pay', async (req, res) => {
//   try {
//     // Here you could integrate Razorpay/Stripe in future
//     const newPayment = new Payment(req.body);
//     await newPayment.save();

//     res.json({
//       success: true,
//       message: 'Payment processed and stored successfully',
//       savedData: newPayment,
//     });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// module.exports = router;
// backend/routes/payment.js
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

// Define schema for booking
const bookingSchema = new mongoose.Schema({
  stationId: String,
  stationName: String,
  location: String,
  city: String,
  userName: String,
  date: String,
  time: String,
  price: Number,
  paymentStatus: { type: String, default: "Paid" },
  createdAt: { type: Date, default: Date.now },
});

// Define schema for payment details
const paymentSchema = new mongoose.Schema({
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: "Booking" },
  cardNumber: String,
  nameOnCard: String,
  expiry: String,
  cvv: String,
  amount: Number,
  createdAt: { type: Date, default: Date.now },
});

const Booking =
  mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
const Payment =
  mongoose.models.Payment || mongoose.model("Payment", paymentSchema);

router.post("/pay", async (req, res) => {
  try {
    const { booking, payment } = req.body;

    // Save booking first
    const newBooking = new Booking({
      stationId: booking.stationId,
      stationName: booking.stationName,
      location: booking.location,
      city: booking.city,
      userName: booking.name,
      date: booking.date,
      time: booking.time,
      price: booking.price,
      paymentStatus: "Paid",
    });
    await newBooking.save();

    // Save payment and link to booking
    const newPayment = new Payment({
      bookingId: newBooking._id,
      cardNumber: payment.cardNumber,
      nameOnCard: payment.nameOnCard,
      expiry: payment.expiry,
      cvv: payment.cvv,
      amount: payment.amount,
    });
    await newPayment.save();

    res.json({
      success: true,
      message: "Booking and Payment saved successfully!",
      booking: newBooking,
      payment: newPayment,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
