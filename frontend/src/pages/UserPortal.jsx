import { useEffect, useState } from 'react'
import { roomService, bookingService } from '../services/api'
import { useBooking } from '../components/BookingContext'
import BookingModal from '../components/BookingModal'
import SuccessNotification from '../components/SuccessNotification'
import MyBookings from './MyBookings'
import UserProfile from './UserProfile'

const card = {
  borderRadius: '16px',
  border: '1px solid #f1f5f9',
  background: '#fff',
  padding: '20px',
  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
}

function UserPortal({ view, onNavigate, profile }) {
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [showSuccessNotification, setShowSuccessNotification] = useState(false)
  
  const { bookings, fetchUserBookings, addBooking } = useBooking()

  useEffect(() => { fetchData() }, [])
  useEffect(() => { 
    if (profile?.email) {
      fetchUserBookings(profile.email)
    }
  }, [profile?.email, fetchUserBookings])

  const fetchData = async () => {
    try {
      const roomsRes = await roomService.getAllRooms()
      console.log('Rooms fetched:', roomsRes)
      setRooms(roomsRes.data || roomsRes || [])
    } catch (error) {
      console.error('Error fetching rooms:', error)
    }
    finally { setLoading(false) }
  }

  const handleBookRoom = (room) => {
    setSelectedRoom(room)
    setShowBookingModal(true)
  }

  const handleBookingSuccess = (newBooking) => {
    addBooking(newBooking)
    const message = `${selectedRoom?.roomType} booked for ${new Date(newBooking.checkInDate).toLocaleDateString()}!`
    setSuccessMessage(message)
    setShowSuccessNotification(true)
    
    // Update room status to occupied (optimistic update)
    setRooms(prev => prev.map(room => 
      room.id === selectedRoom?.id 
        ? { ...room, status: 'OCCUPIED' }
        : room
    ))
  }

  const isRoomBooked = (roomId) => {
    return bookings.some(booking => 
      booking.room?.id === roomId && 
      (booking.status === 'CONFIRMED' || booking.status === 'CHECKED_IN')
    )
  }

  const available = rooms.filter(r => r.status === 'AVAILABLE')
  const occupied  = rooms.filter(r => r.status === 'OCCUPIED')
  const avgRate   = rooms.length
    ? Math.round(rooms.reduce((t, r) => t + Number(r.price || 0), 0) / rooms.length)
    : 0

  const confirmedBookings = bookings.filter(b => b.status === 'CONFIRMED' || b.status === 'CHECKED_IN')

  if (loading) {
    return (
      <div style={{ ...card, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '200px' }}>
        <p style={{ fontSize: '14px', color: '#94a3b8' }}>Loading…</p>
      </div>
    )
  }

  /* ── delegate to sub-pages ── */
  if (view === 'my-bookings') return <MyBookings rooms={rooms} />
  if (view === 'profile')     return <UserProfile profile={profile} />

  /* ── Rooms view ── */
  if (view === 'rooms') {
    return (
      <>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ ...card, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <div>
            <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6366f1', margin: 0 }}>
              Room Listing
            </p>
            <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0' }}>
              Browse available stays
            </h2>
            <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
              Explore all rooms and check availability.
            </p>
          </div>
          <span style={{ borderRadius: '10px', border: '1px solid #bbf7d0', background: '#f0fdf4', padding: '8px 16px', fontSize: '14px', fontWeight: 600, color: '#15803d' }}>
            {available.length} available now
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '16px' }} className="sm-grid-2 lg-grid-3">
          {rooms.length === 0 ? (
            <div style={{ gridColumn: '1/-1', ...card, textAlign: 'center', padding: '48px' }}>
              <p style={{ fontSize: '14px', color: '#94a3b8' }}>No rooms found.</p>
            </div>
          ) : rooms.map(room => {
            const isAvail = room.status === 'AVAILABLE'
            return (
              <article key={room.id} style={{ ...card, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                  <div>
                    <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', margin: 0 }}>
                      Room {room.roomNumber}
                    </p>
                    <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', margin: '4px 0 0' }}>
                      {room.roomType}
                    </h3>
                  </div>
                  <span style={{ borderRadius: '9999px', padding: '2px 10px', flexShrink: 0, fontSize: '12px', fontWeight: 600, background: isAvail ? '#f0fdf4' : '#f1f5f9', color: isAvail ? '#15803d' : '#64748b' }}>
                    {room.status}
                  </span>
                </div>
                <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {[['Nightly rate', `$${room.price}`], ['Capacity', `${room.maxOccupancy} guests`]].map(([label, val]) => (
                    <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '10px', background: '#f8fafc', padding: '10px 16px', fontSize: '14px' }}>
                      <span style={{ color: '#64748b' }}>{label}</span>
                      <span style={{ fontWeight: 700, color: '#0f172a' }}>{val}</span>
                    </div>
                  ))}
                </div>
                {room.description && (
                  <p style={{ marginTop: '12px', fontSize: '12px', color: '#94a3b8', lineHeight: 1.6 }}>{room.description}</p>
                )}
                
                {/* Book Now Button */}
                <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #f1f5f9' }}>
                  {isAvail && !isRoomBooked(room.id) ? (
                    <button
                      type="button"
                      onClick={() => handleBookRoom(room)}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        backgroundColor: '#4f46e5',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '10px',
                        fontSize: '14px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'background-color 0.15s'
                      }}
                      onMouseEnter={e => e.target.style.backgroundColor = '#4338ca'}
                      onMouseLeave={e => e.target.style.backgroundColor = '#4f46e5'}
                    >
                      Book Now
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        backgroundColor: '#f1f5f9',
                        color: '#94a3b8',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        fontSize: '14px',
                        fontWeight: 600,
                        cursor: 'not-allowed'
                      }}
                    >
                      {isRoomBooked(room.id) ? 'Already Booked' : 'Not Available'}
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
        </div>
        
        {/* Booking Modal */}
        <BookingModal
          room={selectedRoom}
          isOpen={showBookingModal}
          onClose={() => {
            setShowBookingModal(false)
            setSelectedRoom(null)
          }}
          onBookingSuccess={handleBookingSuccess}
          userProfile={profile}
        />
        
        {/* Success Notification */}
        <SuccessNotification
          message={successMessage}
          isVisible={showSuccessNotification}
          onClose={() => setShowSuccessNotification(false)}
        />
      </>
    )
  }

  /* ── Overview ── */
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Hero */}
      <section style={{ position: 'relative', overflow: 'hidden', borderRadius: '16px', background: 'linear-gradient(135deg, #4f46e5 0%, #4338ca 50%, #0369a1 100%)', color: '#fff', boxShadow: '0 8px 24px rgba(79,70,229,0.25)', padding: '28px 32px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ minWidth: 0, maxWidth: '480px' }}>
            <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c7d2fe', margin: 0 }}>
              My Dashboard
            </p>
            <h2 style={{ fontSize: '26px', fontWeight: 800, lineHeight: 1.25, margin: '6px 0 0' }}>
              Welcome back, {profile?.name}
            </h2>
            <p style={{ marginTop: '8px', fontSize: '14px', color: '#c7d2fe', lineHeight: 1.6 }}>
              Manage your stays, browse rooms, and view your bookings.
            </p>
            <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <button type="button" onClick={() => onNavigate('rooms')}
                style={{ borderRadius: '10px', background: '#fff', padding: '10px 20px', fontSize: '14px', fontWeight: 600, color: '#4f46e5', border: 'none', cursor: 'pointer' }}>
                Browse Rooms
              </button>
              <button type="button" onClick={() => onNavigate('my-bookings')}
                style={{ borderRadius: '10px', border: '1px solid rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.1)', padding: '10px 20px', fontSize: '14px', fontWeight: 600, color: '#fff', cursor: 'pointer' }}>
                My Bookings
              </button>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexShrink: 0, flexWrap: 'wrap' }}>
            {[
              { label: 'Available Rooms', value: available.length },
              { label: 'My Bookings',     value: bookings.length },
              { label: 'Avg / night',     value: `$${avgRate}` },
            ].map(pill => (
              <div key={pill.label} style={{ borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.1)', padding: '12px 20px' }}>
                <p style={{ fontSize: '11px', color: '#c7d2fe', margin: 0 }}>{pill.label}</p>
                <p style={{ fontSize: '24px', fontWeight: 800, margin: '2px 0 0' }}>{pill.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }} className="lg-grid-4">
        {[
          { label: 'Total Bookings',    value: bookings.length,           sub: 'All time',           bg: '#6366f1', light: '#eef2ff', text: '#4338ca' },
          { label: 'Active Stays',      value: confirmedBookings.length,  sub: 'Confirmed / checked in', bg: '#10b981', light: '#f0fdf4', text: '#047857' },
          { label: 'Available Rooms',   value: available.length,          sub: 'Ready to book',      bg: '#0ea5e9', light: '#f0f9ff', text: '#0369a1' },
          { label: 'Avg Nightly Rate',  value: `$${avgRate}`,             sub: 'Across all rooms',   bg: '#f59e0b', light: '#fffbeb', text: '#b45309' },
        ].map(s => (
          <div key={s.label} style={{ ...card, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8', margin: 0 }}>{s.label}</p>
                <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>{s.sub}</p>
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '18px', color: '#fff', fontWeight: 800 }}>{typeof s.value === 'number' ? s.value : s.value[0]}</span>
              </div>
            </div>
            <p style={{ fontSize: '30px', fontWeight: 800, color: s.text, margin: 0, lineHeight: 1 }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Featured rooms + Recent bookings */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '16px' }} className="lg-grid-2">

        {/* Featured available rooms */}
        <div style={{ ...card }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div>
              <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', margin: 0 }}>Available Now</p>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: '4px 0 0' }}>Featured Rooms</h3>
            </div>
            <button type="button" onClick={() => onNavigate('rooms')}
              style={{ borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', padding: '6px 14px', fontSize: '12px', fontWeight: 600, color: '#475569', cursor: 'pointer' }}>
              See all →
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {available.length === 0 ? (
              <p style={{ fontSize: '14px', color: '#94a3b8', padding: '12px 0' }}>No available rooms right now.</p>
            ) : available.slice(0, 4).map(room => (
              <div key={room.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '10px', background: '#f8fafc', padding: '12px 16px' }}>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a', margin: 0 }}>Room {room.roomNumber} — {room.roomType}</p>
                  <p style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>Up to {room.maxOccupancy} guests</p>
                </div>
                <p style={{ fontSize: '14px', fontWeight: 700, color: '#4f46e5', margin: 0 }}>
                  ${room.price}<span style={{ fontSize: '11px', fontWeight: 400, color: '#94a3b8' }}>/night</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent bookings */}
        <div style={{ ...card }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div>
              <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', margin: 0 }}>Recent Activity</p>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: '4px 0 0' }}>My Bookings</h3>
            </div>
            <button type="button" onClick={() => onNavigate('my-bookings')}
              style={{ borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', padding: '6px 14px', fontSize: '12px', fontWeight: 600, color: '#475569', cursor: 'pointer' }}>
              View all →
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {bookings.length === 0 ? (
              <p style={{ fontSize: '14px', color: '#94a3b8', padding: '12px 0' }}>No bookings yet.</p>
            ) : bookings.slice(0, 4).map(b => {
              const statusColors = {
                CONFIRMED:   { bg: '#eff6ff', color: '#1d4ed8' },
                CHECKED_IN:  { bg: '#f0fdf4', color: '#15803d' },
                CHECKED_OUT: { bg: '#f8fafc', color: '#475569' },
                CANCELLED:   { bg: '#fef2f2', color: '#b91c1c' },
              }
              const sc = statusColors[b.status] || { bg: '#f8fafc', color: '#475569' }
              return (
                <div key={b.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '10px', background: '#f8fafc', padding: '12px 16px' }}>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a', margin: 0 }}>
                      Room {b.room?.roomNumber || '—'}
                    </p>
                    <p style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>
                      {b.checkInDate ? new Date(b.checkInDate).toLocaleDateString() : '—'} → {b.checkOutDate ? new Date(b.checkOutDate).toLocaleDateString() : '—'}
                    </p>
                  </div>
                  <span style={{ borderRadius: '9999px', padding: '3px 10px', fontSize: '11px', fontWeight: 600, background: sc.bg, color: sc.color }}>
                    {b.status}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </div>
  )
}

export default UserPortal
