const API_BASE_URL = 'http://localhost:8080/api';

const getToken = () => localStorage.getItem('hotel-jwt-token')

const apiCall = async (endpoint, options = {}) => {
  const token = getToken()
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err.message || `HTTP ${response.status}`)
  }

  return response.json()
}

// Auth
export const authService = {
  login:    (data) => apiCall('/auth/login',    { method: 'POST', body: JSON.stringify(data) }),
  register: (data) => apiCall('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
}

// Guest API calls
export const guestService = {
  getAllGuests:      ()           => apiCall('/guests'),
  getGuestById:     (id)         => apiCall(`/guests/${id}`),
  getGuestByEmail:  (email)      => apiCall(`/guests/email/${email}`),
  createGuest:      (data)       => apiCall('/guests',     { method: 'POST',   body: JSON.stringify(data) }),
  updateGuest:      (id, data)   => apiCall(`/guests/${id}`, { method: 'PUT',  body: JSON.stringify(data) }),
  deleteGuest:      (id)         => apiCall(`/guests/${id}`, { method: 'DELETE' }),
}

// Room API calls
export const roomService = {
  getAllRooms:       ()           => apiCall('/rooms'),
  getRoomById:      (id)         => apiCall(`/rooms/${id}`),
  getAvailableRooms:()           => apiCall('/rooms/available'),
  getRoomsByType:   (type)       => apiCall(`/rooms/type/${type}`),
  getRoomsByStatus: (status)     => apiCall(`/rooms/status/${status}`),
  createRoom:       (data)       => apiCall('/rooms',      { method: 'POST',  body: JSON.stringify(data) }),
  updateRoom:       (id, data)   => apiCall(`/rooms/${id}`, { method: 'PUT',  body: JSON.stringify(data) }),
  updateRoomStatus: (id, status) => apiCall(`/rooms/${id}/status?status=${status}`, { method: 'PATCH' }),
  deleteRoom:       (id)         => apiCall(`/rooms/${id}`, { method: 'DELETE' }),
}

// Booking API calls
export const bookingService = {
  getAllBookings:       ()           => apiCall('/bookings'),
  getBookingById:      (id)         => apiCall(`/bookings/${id}`),
  getBookingsByGuest:  (guestId)    => apiCall(`/bookings/guest/${guestId}`),
  getBookingsByRoom:   (roomId)     => apiCall(`/bookings/room/${roomId}`),
  getBookingsByStatus: (status)     => apiCall(`/bookings/status/${status}`),
  createBooking:       (data)       => apiCall('/bookings',    { method: 'POST',  body: JSON.stringify(data) }),
  updateBookingStatus: (id, status) => apiCall(`/bookings/${id}/status?status=${status}`, { method: 'PATCH' }),
  deleteBooking:       (id)         => apiCall(`/bookings/${id}`, { method: 'DELETE' }),
};