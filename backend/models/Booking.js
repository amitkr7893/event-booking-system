const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  seats: Number,
  amount: Number,
  paymentId: String,
  status: String
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);