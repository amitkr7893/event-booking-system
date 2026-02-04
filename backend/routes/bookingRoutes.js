const express = require("express");
const Booking = require("../models/Booking");
const Event = require("../models/Event");
const User = require("../models/User");
const auth = require("../middleware/authMiddleware");
const mailer = require("../config/mailer");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const { eventId, seats, paymentId, amount } = req.body;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (event.availableSeats < seats)
      return res.status(400).json({ message: "Seats not available" });

    event.availableSeats -= seats;
    await event.save();

    const booking = await Booking.create({
      user: req.user.id,
      event: eventId,
      seats,
      paymentId,
      amount,
      status: "confirmed"
    });

    const user = await User.findById(req.user.id);

    if (user?.email) {
      await mailer.sendMail({
        to: user.email,
        subject: "Booking Confirmed",
        text: `Your booking for ${event.title} is confirmed.`
      });
    }

    res.json(booking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Booking failed" });
  }
});

module.exports = router;