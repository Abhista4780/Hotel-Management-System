import { useState } from 'react'
import { useBooking } from '../components/BookingContext'

const statusConfig = {
  CONFIRMED:   { bg: '#eff6ff', color: '#1d4ed8', dot: '#3b82f6',  label: 'Confirmed' },
  CHECKED_IN:  { bg: '#f0fdf4', color: '#15803d', dot: '#22c55e',  label: 'Checked In' },
  CHECKED_OUT: { bg: '#f8fafc', color: '#475569', dot: '#94a3b8',  label: 'Checked Out' },
  CANCELLED:   { bg: '#fef2f2', color: '#b91c1c', dot: '#ef4444',  label: 'Cancelled' },
}

const card = {
  borderRadius: '16px',
  border: '1px solid #f1f5f9',
  background: '#fff',
  padding: '20px',
  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
}

function MyBookings({ rooms }) {
  const { bookings, cancelBooking, deleteBooking } = useBooking()
  const [cancellingId, setCancellingId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  
  const fmt = (d) => d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'

  const getRoomInfo = (booking) => {
    const room = rooms.find(r => r.id === booking.room?.id)
    return room ? `Room ${room.roomNumber} — ${room.roomType}` : `Room ${booking.room?.roomNumber || '—'}`
  }

  const nights = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return 0
    const diff = new Date(checkOut) - new Date(checkIn)
    return Math.max(0, Math.round(diff / (1000 * 60 * 60 * 24)))
  }

  const handleCancelBooking = async (bookingId) => {
    setCancellingId(bookingId)
    const success = await cancelBooking(bookingId)
    if (!success) {
      alert('Failed to cancel booking. Please try again.')
    }
    setCancellingId(null)
  }

  const handleDeleteBooking = async (bookingId) => {
    if (!confirm('Are you sure you want to delete this booking? This action cannot be undone.')) {
      return
    }
    setDeletingId(bookingId)
    const success = await deleteBooking(bookingId)
    if (!success) {
      alert('Failed to delete booking. Please try again.')
    }
    setDeletingId(null)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Page header */}
      <div style={{ ...card }}>
        <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6366f1', margin: 0 }}>
          My Bookings
        </p>
        <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0' }}>
          Your reservation history
        </h2>
        <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
          View and track all your hotel bookings.
        </p>
      </div>

      {/* Summary strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }} className="lg-grid-4">
        {[
          { label: 'Total',       value: bookings.length,                                          color: '#6366f1' },
          { label: 'Confirmed',   value: bookings.filter(b => b.status === 'CONFIRMED').length,    color: '#3b82f6' },
          { label: 'Checked In',  value: bookings.filter(b => b.status === 'CHECKED_IN').length,   color: '#22c55e' },
          { label: 'Cancelled',   value: bookings.filter(b => b.status === 'CANCELLED').length,    color: '#ef4444' },
        ].map(s => (
          <div key={s.label} style={{ ...card, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: s.color, flexShrink: 0 }} />
            <div>
              <p style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: 0, lineHeight: 1 }}>{s.value}</p>
              <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '3px' }}>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Booking list */}
      {bookings.length === 0 ? (
        <div style={{ ...card, textAlign: 'center', padding: '56px 24px' }}>
          <p style={{ fontSize: '32px', margin: '0 0 12px' }}>🛏️</p>
          <p style={{ fontSize: '16px', fontWeight: 600, color: '#334155', margin: 0 }}>No bookings yet</p>
          <p style={{ fontSize: '14px', color: '#94a3b8', marginTop: '6px' }}>Browse available rooms to make your first reservation.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {bookings.map(b => {
            const sc = statusConfig[b.status] || statusConfig.CHECKED_OUT
            const n  = nights(b.checkInDate, b.checkOutDate)
            return (
              <div key={b.id} style={{ ...card, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px', justifyContent: 'space-between' }}>

                {/* left — room + dates */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: 0 }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '20px' }}>
                    🏨
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                      {getRoomInfo(b)}
                    </p>
                    <p style={{ fontSize: '13px', color: '#64748b', marginTop: '3px' }}>
                      {fmt(b.checkInDate)} → {fmt(b.checkOutDate)}
                      {n > 0 && <span style={{ marginLeft: '8px', color: '#94a3b8' }}>· {n} night{n !== 1 ? 's' : ''}</span>}
                    </p>
                  </div>
                </div>

                {/* right — total + status + actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
                  {b.totalAmount != null && (
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>Total</p>
                      <p style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0' }}>
                        ${Number(b.totalAmount).toFixed(2)}
                      </p>
                    </div>
                  )}
                  
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', borderRadius: '9999px', padding: '5px 12px', fontSize: '12px', fontWeight: 600, background: sc.bg, color: sc.color, whiteSpace: 'nowrap' }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: sc.dot }} />
                      {sc.label}
                    </span>
                    
                    {/* Action buttons */}
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {b.status === 'CONFIRMED' && (
                        <button
                          type="button"
                          onClick={() => handleCancelBooking(b.id)}
                          disabled={cancellingId === b.id}
                          style={{
                            padding: '4px 8px',
                            fontSize: '11px',
                            fontWeight: 600,
                            border: '1px solid #fecaca',
                            backgroundColor: '#fef2f2',
                            color: '#b91c1c',
                            borderRadius: '6px',
                            cursor: cancellingId === b.id ? 'not-allowed' : 'pointer',
                            opacity: cancellingId === b.id ? 0.6 : 1
                          }}
                        >
                          {cancellingId === b.id ? 'Cancelling...' : 'Cancel'}
                        </button>
                      )}
                      
                      {(b.status === 'CANCELLED' || b.status === 'CHECKED_OUT') && (
                        <button
                          type="button"
                          onClick={() => handleDeleteBooking(b.id)}
                          disabled={deletingId === b.id}
                          style={{
                            padding: '4px 8px',
                            fontSize: '11px',
                            fontWeight: 600,
                            border: '1px solid #d1d5db',
                            backgroundColor: '#f9fafb',
                            color: '#6b7280',
                            borderRadius: '6px',
                            cursor: deletingId === b.id ? 'not-allowed' : 'pointer',
                            opacity: deletingId === b.id ? 0.6 : 1
                          }}
                        >
                          {deletingId === b.id ? 'Deleting...' : 'Delete'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default MyBookings
