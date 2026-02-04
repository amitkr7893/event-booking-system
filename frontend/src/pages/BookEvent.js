import { useState } from "react"
import api from "../api/api"
import "./BookEvent.css"

export default function BookEvent({ event, onClose }) {
  const [seats, setSeats] = useState(1)
  const [error, setError] = useState("")
  const [booking, setBooking] = useState(false)

  const book = async () => {
    if (seats < 1 || seats > event.availableSeats) {
      setError("Invalid number of seats")
      return
    }

    try {
      setBooking(true)
      setError("")

      await api.post("/bookings", {
        eventId: event._id,
        seats,
        paymentId: "test_payment_123",
        amount: seats * event.price,
      })
      onClose(true)
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed")
    } finally {
      setBooking(false)
    }
  }

  return (
    <div className="book-card">
      <h2>{event.title}</h2>
      <p className="book-date">
        {new Date(event.date).toDateString()}
      </p>

      <p>Price per seat: ₹{event.price}</p>
      <p>Available seats: {event.availableSeats}</p>

      <label className="seat-label">
        Seats
        <input
          type="number"
          min="1"
          max={event.availableSeats}
          value={seats}
          onChange={(e) => setSeats(Number(e.target.value))}
        />
      </label>

      <p className="total">
        Total: ₹{seats * event.price}
      </p>

      {error && <div className="book-error">{error}</div>}

      <button
        className="confirm-btn"
        onClick={book}
        disabled={booking}
      >
        {booking ? "Booking..." : "Confirm Booking"}
      </button>
    </div>
  )
}