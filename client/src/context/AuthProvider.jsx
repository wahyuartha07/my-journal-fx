import { useEffect, useState } from 'react'
import { AuthContext } from './authContext'
import { apiRequest } from '../lib/api'
import { getToken, setToken, clearToken } from '../lib/token'

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(() => Boolean(getToken()))

  useEffect(() => {
    const token = getToken()
    if (!token) {
      return
    }

    apiRequest('/me', { token })
      .then((result) => setUser(result.data.user))
      .catch((error) => {
        if (error.status === 401) {
          clearToken()
        }
      })
      .finally(() => setIsLoading(false))
  }, [])

  const login = (token, userData) => {
    setToken(token)
    setUser(userData)
  }

  const logout = () => {
    clearToken()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider