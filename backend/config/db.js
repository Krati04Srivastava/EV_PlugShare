//const mongoose = require('mongoose');
//mongoose.connect('mongodb://localhost:27017/evplugshare', { useNewUrlParser: true, useUnifiedTopology: true });
const mongoose = require("mongoose");

const connectDB = () => {
  mongoose.connect("mongodb://127.0.0.1:27017/evplugshare")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));
};
module.exports = connectDB;
