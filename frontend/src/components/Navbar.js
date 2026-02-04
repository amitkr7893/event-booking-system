import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import "./Navbar.css"

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  const handleAdminClick = () => {
    navigate("/admin")
  }

  const isAdmin = user?.role === "admin"

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">
          EventHub
        </Link>
      </div>

      <div className="nav-right">
        {user ? (
          <>
            {isAdmin && (
              <button className="admin-btn" onClick={handleAdminClick}>
                Admin
              </button>
            )}

            <span className="user-email">{user.email}</span>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <div className="" >
              <Link to="/login">Login</Link>
              <Link to="/register" className="register-btn">
                Register
              </Link>
            </div>
          </>
        )}
      </div>
    </nav>
  )
}