import { createContext, useState, useContext } from "react"

export const AuthContext = createContext()

function decodeToken(token) {
  try {
    return JSON.parse(atob(token.split(".")[1]))
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const storedToken = localStorage.getItem("token")

  const [token, setToken] = useState(storedToken)
  const [user, setUser] = useState(
    storedToken ? decodeToken(storedToken) : null
  )

  const login = token => {
    localStorage.setItem("token", token)
    setToken(token)
    setUser(decodeToken(token))
  }

  const logout = () => {
    localStorage.removeItem("token")
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider")
  }
  return context
}