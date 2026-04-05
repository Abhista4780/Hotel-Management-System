import { createContext, useContext, useState, useCallback } from 'react'
import { bookingService } from '../services/api'

const BookingContext = createContext()

export const useBooking = () => {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider')
  }
  return context
}

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchBookings = useCallback(async () => {
    setLoading(true)
    try {
      const response = await bookingService.getAllBookings()
      setBookings(response.data || [])
    } catch (error) {
      console.error('Failed to fetch bookings:', error)
      setBookings([])
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchUserBookings = useCallback(async (userEmail) => {
    setLoading(true)
    try {
      const response = await bookingService.getAllBookings()
      const allBookings = response.data || []
      // Filter bookings by user email (assuming guest email matches user email)
      const userBookings = allBookings.filter(booking => 
        booking.guest?.email === userEmail
      )
      setBookings(userBookings)
    } catch (error) {
      console.error('Failed to fetch user bookings:', error)
      setBookings([])
    } finally {
      setLoading(false)
    }
  }, [])

  const addBooking = useCallback((newBooking) => {
    setBookings(prev => [newBooking, ...prev])
  }, [])

  const updateBooking = useCallback((bookingId, updates) => {
    setBookings(prev => 
      prev.map(booking => 
        booking.id === bookingId 
          ? { ...booking, ...updates }
          : booking
      )
    )
  }, [])

  const cancelBooking = useCallback(async (bookingId) => {
    try {
      await bookingService.updateBookingStatus(bookingId, 'CANCELLED')
      updateBooking(bookingId, { status: 'CANCELLED' })
      return true
    } catch (error) {
      console.error('Failed to cancel booking:', error)
      return false
    }
  }, [updateBooking])

  const deleteBooking = useCallback(async (bookingId) => {
    try {
      await bookingService.deleteBooking(bookingId)
      setBookings(prev => prev.filter(booking => booking.id !== bookingId))
      return true
    } catch (error) {
      console.error('Failed to delete booking:', error)
      return false
    }
  }, [])

  const value = {
    bookings,
    loading,
    fetchBookings,
    fetchUserBookings,
    addBooking,
    updateBooking,
    cancelBooking,
    deleteBooking
  }

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  )
}