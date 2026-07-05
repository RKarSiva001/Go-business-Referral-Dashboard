import { createContext, useContext, useState } from 'react'
import { getToken, setToken, clearToken } from '../../utils/cookies'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(getToken()))

  const login = (token) => {
    setToken(token)
    setIsAuthenticated(true)
  }

  const logout = () => {
    clearToken()
    setIsAuthenticated(false)
  }

  const value = { isAuthenticated, login, logout }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}