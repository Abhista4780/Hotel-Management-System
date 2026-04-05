import { useEffect, useState } from 'react'
import { bookingService, guestService, roomService } from '../services/api'

function BookingManagement() {
  const [bookings, setBookings] = useState([])
  const [guests, setGuests] = useState([])
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    guestId: '',
    roomId: '',
    checkInDate: '',
    checkOutDate: '',
    numberOfGuests: '',
    specialRequests: '',
  })

  const bookingStatuses = ['CONFIRMED', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED']

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [bookingsResponse, guestsResponse, roomsResponse] = await Promise.all([
        bookingService.getAllBookings(),
        guestService.getAllGuests(),
        roomService.getAllRooms(),
      ])

      setBookings(bookingsResponse.data || [])
      setGuests(guestsResponse.data || [])
      setRooms(roomsResponse.data || [])
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      const bookingData = {
        ...formData,
        guestId: parseInt(formData.guestId),
        roomId: parseInt(formData.roomId),
        numberOfGuests: parseInt(formData.numberOfGuests),
      }

      await bookingService.createBooking(bookingData)
      fetchData()
      resetForm()
    } catch (error) {
      console.error('Error creating booking:', error)
      alert('Error creating booking. Please try again.')
    }
  }

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      await bookingService.updateBookingStatus(bookingId, newStatus)
      fetchData()
    } catch (error) {
      console.error('Error updating booking status:', error)
      alert('Error updating booking status. Please try again.')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      try {
        await bookingService.deleteBooking(id)
        fetchData()
      } catch (error) {
        console.error('Error deleting booking:', error)
        alert('Error deleting booking. Please try again.')
      }
    }
  }

  const resetForm = () => {
    setFormData({
      guestId: '',
      roomId: '',
      checkInDate: '',
      checkOutDate: '',
      numberOfGuests: '',
      specialRequests: '',
    })
    setShowForm(false)
  }

  const handleInputChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
  }

  const formatDate = (dateString) => new Date(dateString).toLocaleDateString()

  const getGuestName = (guestId) => {
    const guest = guests.find((item) => item.id === guestId)
    return guest ? `${guest.firstName} ${guest.lastName}` : 'Unknown Guest'
  }

  const getRoomNumber = (roomId) => {
    const room = rooms.find((item) => item.id === roomId)
    return room ? room.roomNumber : 'Unknown Room'
  }

  const getAvailableRooms = () => rooms.filter((room) => room.status === 'AVAILABLE')

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    background: '#fff',
  }

  const labelStyle = {
    display: 'block',
    fontSize: '14px',
    fontWeight: 600,
    color: '#374151',
    marginBottom: '6px',
  }

  const card = {
    borderRadius: '16px',
    border: '1px solid #f1f5f9',
    background: '#fff',
    padding: '20px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
  }

  const statusColors = {
    CONFIRMED:   { background: '#eff6ff', color: '#1d4ed8' },
    CHECKED_IN:  { background: '#f0fdf4', color: '#15803d' },
    CHECKED_OUT: { background: '#f8fafc', color: '#475569' },
    CANCELLED:   { background: '#fef2f2', color: '#b91c1c' },
  }

  if (loading) {
    return (
      <div style={{ ...card, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '200px' }}>
        <p style={{ fontSize: '14px', color: '#94a3b8' }}>Loading bookings…</p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Header */}
      <div style={{ ...card, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
        <div>
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6366f1', margin: 0 }}>
            Booking Management
          </p>
          <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0' }}>
            Manage all bookings
          </h2>
          <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
            Create reservations and update booking status.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          style={{ borderRadius: '10px', background: '#4f46e5', padding: '10px 20px', fontSize: '14px', fontWeight: 600, color: '#fff', border: 'none', cursor: 'pointer' }}
          onMouseEnter={e => e.currentTarget.style.background = '#4338ca'}
          onMouseLeave={e => e.currentTarget.style.background = '#4f46e5'}
        >
          + Create Booking
        </button>
      </div>

      {/* Modal — user modal UI, admin fields */}
      {showForm && (
        <div
          style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}
          onClick={resetForm}
        >
          <div
            style={{ backgroundColor: '#fff', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto' }}
            onClick={e => e.stopPropagation()}
          >
            {/* Modal header */}
            <div style={{ padding: '24px 24px 20px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', margin: 0 }}>Create new booking</h2>
                <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>Admin booking panel</p>
              </div>
              <button
                type="button"
                onClick={resetForm}
                style={{ width: '32px', height: '32px', borderRadius: '8px', border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
              >
                <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: '16px', height: '16px', color: '#6b7280' }}>
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            {/* Modal form */}
            <form onSubmit={handleSubmit} style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

              {/* Guest + Room */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={labelStyle}>Guest</label>
                  <select name="guestId" value={formData.guestId} onChange={handleInputChange} required style={inputStyle}>
                    <option value="">Select guest</option>
                    {guests.map(g => (
                      <option key={g.id} value={g.id}>{g.firstName} {g.lastName}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Room</label>
                  <select name="roomId" value={formData.roomId} onChange={handleInputChange} required style={inputStyle}>
                    <option value="">Select room</option>
                    {getAvailableRooms().map(r => (
                      <option key={r.id} value={r.id}>Room {r.roomNumber} — {r.roomType} (${r.price}/night)</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Check-in + Check-out */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={labelStyle}>Check-in Date</label>
                  <input type="date" name="checkInDate" value={formData.checkInDate} onChange={handleInputChange} required
                    min={new Date().toISOString().split('T')[0]} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Check-out Date</label>
                  <input type="date" name="checkOutDate" value={formData.checkOutDate} onChange={handleInputChange} required
                    min={formData.checkInDate || new Date().toISOString().split('T')[0]} style={inputStyle} />
                </div>
              </div>

              {/* Number of guests */}
              <div>
                <label style={labelStyle}>Number of Guests</label>
                <input type="number" name="numberOfGuests" value={formData.numberOfGuests} onChange={handleInputChange}
                  required min="1" placeholder="Enter guest count" style={inputStyle} />
              </div>

              {/* Special requests */}
              <div>
                <label style={labelStyle}>Special Requests</label>
                <textarea name="specialRequests" value={formData.specialRequests} onChange={handleInputChange}
                  rows="3" placeholder="Add any booking notes"
                  style={{ ...inputStyle, resize: 'vertical' }} />
              </div>

              {/* Footer buttons */}
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button type="button" onClick={resetForm}
                  style={{ flex: 1, padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px', background: '#fff', fontSize: '14px', fontWeight: 600, color: '#374151', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
                  onMouseLeave={e => e.currentTarget.style.background = '#fff'}
                >
                  Cancel
                </button>
                <button type="submit"
                  style={{ flex: 1, padding: '12px 16px', border: 'none', borderRadius: '8px', background: '#4f46e5', fontSize: '14px', fontWeight: 600, color: '#fff', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#4338ca'}
                  onMouseLeave={e => e.currentTarget.style.background = '#4f46e5'}
                >
                  Create Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Bookings table */}
      <div style={{ ...card, padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                {['Guest', 'Room', 'Dates', 'Guests', 'Total', 'Status', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ padding: '48px', textAlign: 'center', color: '#94a3b8', fontSize: '14px' }}>
                    No bookings found. Create your first booking.
                  </td>
                </tr>
              ) : bookings.map(booking => {
                const sc = statusColors[booking.status] || { background: '#f8fafc', color: '#475569' }
                return (
                  <tr key={booking.id} style={{ borderBottom: '1px solid #f1f5f9' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#fafafa'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '14px 16px', fontWeight: 600, color: '#0f172a' }}>{getGuestName(booking.guest?.id)}</td>
                    <td style={{ padding: '14px 16px', color: '#475569' }}>Room {getRoomNumber(booking.room?.id)}</td>
                    <td style={{ padding: '14px 16px', color: '#475569', whiteSpace: 'nowrap' }}>
                      {formatDate(booking.checkInDate)} → {formatDate(booking.checkOutDate)}
                    </td>
                    <td style={{ padding: '14px 16px', color: '#475569' }}>{booking.numberOfGuests}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 600, color: '#0f172a' }}>${booking.totalAmount?.toFixed(2) || '0.00'}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <select
                        value={booking.status}
                        onChange={e => handleStatusChange(booking.id, e.target.value)}
                        style={{ borderRadius: '9999px', padding: '4px 10px', fontSize: '12px', fontWeight: 600, border: 'none', cursor: 'pointer', ...sc }}
                      >
                        {bookingStatuses.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <button
                        type="button"
                        onClick={() => handleDelete(booking.id)}
                        style={{ borderRadius: '8px', background: '#fef2f2', padding: '6px 12px', fontSize: '12px', fontWeight: 600, color: '#b91c1c', border: 'none', cursor: 'pointer' }}
                        onMouseEnter={e => e.currentTarget.style.background = '#fee2e2'}
                        onMouseLeave={e => e.currentTarget.style.background = '#fef2f2'}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default BookingManagement
