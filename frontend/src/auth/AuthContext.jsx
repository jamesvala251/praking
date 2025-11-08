import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../lib/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is authenticated on mount
    const checkAuth = async () => {
      const storedToken = localStorage.getItem('token')
      if (storedToken) {
        // Token exists, but we don't have user info yet
        // User will be set after successful login
        // For now, we'll keep user as null and let login set it
      }
      setLoading(false)
    }
    checkAuth()
  }, [])

  const login = async (email, password) => {
    const { data } = await api.post('/login', { email, password })
    setToken(data.token)
    localStorage.setItem('token', data.token)
    setUser(data.user)
  }

  const logout = async () => {
    if (token) {
      try { await api.post('/logout') } catch {}
    }
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

