import { SESSION_KEY } from '../constants'

const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem('hotel-jwt-token')

  let session = null
  try {
    const stored = localStorage.getItem(SESSION_KEY)
    if (stored) session = JSON.parse(stored)
  } catch {
    localStorage.removeItem(SESSION_KEY)
  }

  // Must have both a valid token and a session
  if (!token || !session || !session.role) return null

  // Role-specific guard
  if (role && session.role !== role) return null

  return children
}

export default ProtectedRoute
