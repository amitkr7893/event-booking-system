import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Events from "./pages/Events"
import Admin from "./pages/Admin"
import Navbar from "./components/Navbar"
import "./App.css"

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar className="navbar" />
        <main className="app-container">
          <Routes>
            <Route path="/" element={<Events />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  )
}