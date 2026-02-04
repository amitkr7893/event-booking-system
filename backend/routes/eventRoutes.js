const express = require("express");
const Event = require("../models/Event");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();

// GET all events
router.get("/", async (_, res) => {
  const events = await Event.find();
  res.json(events);
});

// CREATE event (admin)
router.post("/", auth, admin, async (req, res) => {
  const event = await Event.create({
    ...req.body,
    availableSeats: req.body.totalSeats
  });

  res.json(event);
});

// UPDATE event (admin) — FIXED
router.put("/:id", auth, admin, async (req, res) => {
  try {
    let { title, description, date, price, totalSeats } = req.body;

    totalSeats = Number(totalSeats);
    price = Number(price);

    if (!Number.isInteger(totalSeats) || totalSeats <= 0) {
      return res.status(400).json({ message: "Invalid totalSeats" });
    }

    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // 🔒 booked seats are the truth
    const bookedSeats =
      Number(event.totalSeats) - Number(event.availableSeats);

    // ❌ cannot remove already booked seats
    if (totalSeats < bookedSeats) {
      return res.status(400).json({
        message: `Cannot reduce seats below ${bookedSeats} (already booked)`
      });
    }

    // update fields
    event.title = title;
    event.description = description;
    event.date = date;
    event.price = price;
    event.totalSeats = totalSeats;

    // ✅ THIS is what increases available seats logically
    event.availableSeats = totalSeats - bookedSeats;

    await event.save();
    res.json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error updating event" });
  }
});

// DELETE event (admin)
router.delete("/:id", auth, admin, async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ message: "Event deleted" });
});

module.exports = router;