import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../api/api"
import { useAuth } from "../context/AuthContext"
import "./Admin.css"

export default function Admin() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [events, setEvents] = useState([])

  const [eventId, setEventId] = useState(null)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [date, setDate] = useState("")
  const [price, setPrice] = useState("")
  const [totalSeats, setTotalSeats] = useState("")

  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    if (!user || user.role !== "admin") navigate("/")
  }, [user, navigate])

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    const res = await api.get("/events")
    setEvents(res.data)
  }

  const resetForm = () => {
    setEventId(null)
    setTitle("")
    setDescription("")
    setDate("")
    setPrice("")
    setTotalSeats("")
  }

  const validate = () => {
    const selectedDate = new Date(date)
    if (selectedDate <= new Date()) {
      setError("Event date must be in the future")
      return false
    }
    if (price <= 0) {
      setError("Price must be greater than 0")
      return false
    }
    if (totalSeats <= 0) {
      setError("Total seats must be greater than 0")
      return false
    }
    return true
  }

  const submitHandler = async e => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!validate()) return

    try {
      if (eventId) {
        await api.put(`/events/${eventId}`, {
          title,
          description,
          date,
          price: Number(price),
          totalSeats: Number(totalSeats)
        })
        setSuccess("Event updated successfully")
      } else {
        await api.post("/events", {
          title,
          description,
          date,
          price: Number(price),
          totalSeats: Number(totalSeats)
        })
        setSuccess("Event created successfully")
      }

      resetForm()
      fetchEvents()
    } catch (err) {
      setError(err.response?.data?.message || "Operation failed")
    }
  }

  const handleEdit = event => {
    setEventId(event._id)
    setTitle(event.title)
    setDescription(event.description)
    setDate(event.date.slice(0, 16))
    setPrice(event.price)
    setTotalSeats(event.totalSeats)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="admin-container">
      <div className="admin-left">
        <div className="admin-card sticky">
          <h3>{eventId ? "Edit Event" : "Create Event"}</h3>

          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}

          <form onSubmit={submitHandler}>
            <input
              placeholder="Event Title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />

            <textarea
              placeholder="Event Description"
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
            />

            <input
              type="datetime-local"
              value={date}
              onChange={e => setDate(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Price per seat"
              value={price}
              onChange={e => setPrice(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Total seats"
              value={totalSeats}
              onChange={e => setTotalSeats(e.target.value)}
              required
            />

            <div className="form-actions">
              <button type="submit">
                {eventId ? "Update Event" : "Create Event"}
              </button>

              {eventId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="admin-right">
        <div className="admin-card list">
          <h3>All Events</h3>

          {events.length === 0 && <p>No events available</p>}

          {events.map(e => (
            <div className="event-row" key={e._id}>
              <div>
                <b>{e.title}</b>
                <p className="event-date">
                  {new Date(e.date).toLocaleString()}
                </p>
              </div>

              <div className="event-meta">
                ₹{e.price} | Total: {e.totalSeats} | Available: {e.availableSeats}
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(e)}
                >
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}