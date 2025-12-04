// routes/paymentRoutes.js
const express = require("express");
const Booking = require("../models/Booking");
const router = express.Router();

const RAZORPAY_KEY_ID = "rzp_test_xxx"; // your test key
const RAZORPAY_KEY_SECRET = "your_secret"; // your test secret

router.post("/create-order", async (req, res) => {
  const { amount, bookingData } = req.body; // amount in paise
  
  const options = {
    amount: amount * 100, // convert to paise
    currency: "INR",
    receipt: `booking_${Date.now()}`,
  };

  try {
    // Create Razorpay order
    const order = await razorpay.orders.create(options);
    
    // Save booking with pending status
    const booking = await Booking.create({
      ...bookingData,
      paymentStatus: "pending",
      razorpayOrderId: order.id
    });
    
    res.json({ order, booking });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post("/verify-payment", async (req, res) => {
  const { razorpay_payment_id, razorpay_order_id, razorpay_signature, bookingId } = req.body;

  // Verify payment signature
  const crypto = require("crypto");
  const expectedSignature = crypto
    .createHmac('sha256', RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  if (expectedSignature === razorpay_signature) {
    // Payment verified, update booking
    await Booking.findByIdAndUpdate(bookingId, {
      paymentStatus: "completed",
      razorpayPaymentId: razorpay_payment_id
    });
    
    res.json({ success: true, message: "Payment successful!" });
  } else {
    res.status(400).json({ error: "Invalid payment signature" });
  }
});

module.exports = router;
