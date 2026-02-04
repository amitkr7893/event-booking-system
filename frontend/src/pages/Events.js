import { useEffect, useState } from "react"
import api from "../api/api"
import Modal from "../components/Modal"
import BookEvent from "./BookEvent"
import "./Events.css"

export default function Events() {
  const [events, setEvents] = useState([])
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const fetchEvents = async () => {
    try {
      const res = await api.get("/events")
      setEvents(res.data)
    } catch {
      setError("Failed to load events")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  const closeModal = async (success = false) => {
    setSelectedEvent(null)

    if (success) {
      await fetchEvents()
      alert("Booking confirmed")
    }
  }

  if (loading) return <div className="events-msg">Loading events...</div>
  if (error) return <div className="events-error">{error}</div>

  return (
    <div className="events-page">
      <h2 className="events-title">Available Events</h2>

      <div className="events-grid">
        {events.map((e) => (
          <div className="event-card" key={e._id}>
            <h3>{e.title}</h3>
            <p className="event-date">
              {new Date(e.date).toDateString()}
            </p>
            <p>Seats left: {e.availableSeats}</p>

            {e.availableSeats > 0 ? (
              <button
                className="book-btn"
                onClick={() => setSelectedEvent(e)}
              >
                Book Now
              </button>
            ) : (
              <span className="sold-out">Sold Out</span>
            )}
          </div>
        ))}
      </div>

      {selectedEvent && (
        <Modal onClose={() => closeModal(false)}>
          <BookEvent
            event={selectedEvent}
            onClose={closeModal}
          />
        </Modal>
      )}
    </div>
  )
}