export const SESSION_KEY  = 'hotel-management-session'
export const VALID_ROLES  = ['admin', 'user']
export const USERS_KEY    = 'hotel-registered-users'

// Hardcoded admin credentials
export const ADMIN_EMAIL    = 'admin@hotel.com'
export const ADMIN_PASSWORD = 'admin123'

export const getUsers = () => {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]') }
  catch { return [] }
}

export const saveUser = (user) => {
  const users = getUsers()
  users.push(user)
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}
