// const express = require('express');
// const cors = require('cors');
// const mongoose = require('mongoose');

// // Connect to local Mongo (or connection string)
// mongoose.connect('mongodb://localhost:27017/evplugshare', {
//   useNewUrlParser: true, useUnifiedTopology: true
// });

// const app = express();
// app.use(cors());
// app.use(express.json());
// app.use('./api/book',require("./routes/book"));
// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/chargers', require('./routes/chargers'));
// //app.use('/api/bookings', require('./routes/bookings'));
// //app.use('/api/payments', require('./routes/payments'));


// app.listen(5000, () => console.log('Server running on port 5000'));
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const stationRoutes = require("./routes/stationRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const app = express();
app.use(cors());
app.use(express.json());
connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/stations", stationRoutes);
app.use("/api/book", bookingRoutes);
app.use("/api/pay", paymentRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
