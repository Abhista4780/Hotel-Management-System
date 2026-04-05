import { useEffect, useState } from 'react'
import { guestService, roomService, bookingService } from '../services/api'
import { useBooking } from '../components/BookingContext'

const Icons = {
  users:    <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/></svg>,
  home:     <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/></svg>,
  calendar: <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/></svg>,
  check:    <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>,
  door:     <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm5 6a1 1 0 102 0 1 1 0 00-2 0z" clipRule="evenodd"/></svg>,
  chart:    <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/></svg>,
  info:     <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/></svg>,
}

function Dashboard({ onNavigate }) {
  const [stats, setStats] = useState({
    totalGuests: 0, totalRooms: 0, totalBookings: 0,
    availableRooms: 0, occupiedRooms: 0, loading: true,
  })
  const { bookings, fetchBookings } = useBooking()

  useEffect(() => { 
    fetchData()
    fetchBookings()
  }, [])

  // Update stats when bookings change
  useEffect(() => {
    setStats(prev => ({ ...prev, totalBookings: bookings.length }))
  }, [bookings])

  const confirmedBookings = bookings.filter(b => b.status === 'CONFIRMED')
  const checkedInBookings = bookings.filter(b => b.status === 'CHECKED_IN')
  const upcomingBookings = bookings.filter(b => {
    const checkInDate = new Date(b.checkInDate)
    const today = new Date()
    return b.status === 'CONFIRMED' && checkInDate > today
  })

  const fetchData = async () => {
    try {
      const [gR, rR] = await Promise.all([
        guestService.getAllGuests(),
        roomService.getAllRooms(),
      ])
      const rooms = rR.data || []
      setStats({
        totalGuests:    (gR.data || []).length,
        totalRooms:     rooms.length,
        totalBookings:  bookings.length,
        availableRooms: rooms.filter(r => r.status === 'AVAILABLE').length,
        occupiedRooms:  rooms.filter(r => r.status === 'OCCUPIED').length,
        loading: false,
      })
    } catch {
      setStats(s => ({ ...s, loading: false }))
    }
  }

  const statCards = [
    { label: 'Total Guests',    value: stats.totalGuests,    sub: 'Registered records',   icon: Icons.users,    iconBg: '#0ea5e9', valColor: '#0284c7' },
    { label: 'Total Rooms',     value: stats.totalRooms,     sub: 'Hotel inventory',       icon: Icons.home,     iconBg: '#10b981', valColor: '#059669' },
    { label: 'Total Bookings',  value: stats.totalBookings,  sub: 'All reservations',      icon: Icons.calendar, iconBg: '#8b5cf6', valColor: '#7c3aed' },
    { label: 'Confirmed',       value: confirmedBookings.length, sub: 'Pending check-in',  icon: Icons.check,    iconBg: '#14b8a6', valColor: '#0d9488' },
    { label: 'Checked In',      value: checkedInBookings.length, sub: 'Currently staying', icon: Icons.door,     iconBg: '#f97316', valColor: '#ea580c' },
    { label: 'Upcoming',        value: upcomingBookings.length,  sub: 'Future arrivals',   icon: Icons.chart,    iconBg: '#6366f1', valColor: '#4f46e5' },
  ]

  const actions = [
    { label: 'Add Guest',     sub: 'Register a new guest', icon: Icons.users,    iconBg: '#0ea5e9', target: 'guests' },
    { label: 'Add Room',      sub: 'Create a room record', icon: Icons.home,     iconBg: '#10b981', target: 'rooms' },
    { label: 'New Booking',   sub: 'Start a reservation',  icon: Icons.calendar, iconBg: '#8b5cf6', target: 'bookings' },
    { label: 'Guest Records', sub: 'Review guest info',    icon: Icons.info,     iconBg: '#f97316', target: 'guests' },
  ]

  const activity = [
    { label: 'System initialized successfully', time: '2 min ago',  bg: '#eff6ff', color: '#1d4ed8', dot: '#3b82f6' },
    { label: 'Dashboard data loaded',           time: '5 min ago',  bg: '#f0fdf4', color: '#15803d', dot: '#22c55e' },
    { label: 'Ready for hotel operations',      time: '10 min ago', bg: '#faf5ff', color: '#6d28d9', dot: '#8b5cf6' },
  ]

  const services = [
    { name: 'Database',   status: 'Online', dot: '#22c55e', badgeBg: '#f0fdf4', badgeColor: '#15803d' },
    { name: 'API Server', status: 'Online', dot: '#22c55e', badgeBg: '#f0fdf4', badgeColor: '#15803d' },
    { name: 'Frontend',   status: 'Active', dot: '#3b82f6', badgeBg: '#eff6ff', badgeColor: '#1d4ed8' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* ── Hero ── */}
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '16px',
        background: 'linear-gradient(135deg, #4f46e5 0%, #4338ca 50%, #0369a1 100%)',
        color: '#fff',
        boxShadow: '0 8px 24px rgba(79,70,229,0.25)',
        padding: '28px 32px',
      }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '24px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ minWidth: 0 }}>
            <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c7d2fe', marginBottom: '6px' }}>
              Admin Dashboard
            </p>
            <h2 style={{ fontSize: '26px', fontWeight: 800, lineHeight: 1.25, margin: 0 }}>
              Hotel Operations Center
            </h2>
            <p style={{ marginTop: '8px', fontSize: '14px', color: '#c7d2fe', lineHeight: 1.6, maxWidth: '420px' }}>
              Manage guests, rooms, and bookings from one place.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexShrink: 0 }}>
            {[
              { label: 'System',    value: 'Online' },
              { label: 'Refreshed', value: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
            ].map(pill => (
              <div key={pill.label} style={{
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.1)',
                padding: '12px 20px',
              }}>
                <p style={{ fontSize: '11px', color: '#c7d2fe', margin: 0 }}>{pill.label}</p>
                <p style={{ fontSize: '18px', fontWeight: 700, margin: '2px 0 0' }}>{pill.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stat cards ── */}
      <section style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '16px',
      }}
        className="lg-grid-3"
      >
        {statCards.map(card => (
          <div key={card.label} style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderRadius: '16px',
            border: '1px solid #f1f5f9',
            background: '#fff',
            padding: '20px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', margin: 0 }}>
                  {card.label}
                </p>
                <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>{card.sub}</p>
              </div>
              <div style={{
                width: '40px', height: '40px', flexShrink: 0,
                borderRadius: '10px',
                background: card.iconBg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff',
              }}>
                {card.icon}
              </div>
            </div>
            <p style={{ marginTop: '20px', fontSize: '32px', fontWeight: 800, lineHeight: 1, color: card.valColor }}>
              {stats.loading ? '—' : card.value}
            </p>
          </div>
        ))}
      </section>

      {/* ── Quick actions ── */}
      <section style={{
        borderRadius: '16px',
        border: '1px solid #f1f5f9',
        background: '#fff',
        padding: '24px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div>
            <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', margin: 0 }}>
              Quick Actions
            </p>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: '4px 0 0' }}>
              Jump into admin work
            </h3>
          </div>
          <p style={{ fontSize: '12px', color: '#94a3b8' }}>Navigates to the correct page</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }} className="sm-grid-4">
          {actions.map(action => (
            <button
              key={action.label}
              type="button"
              onClick={() => onNavigate?.(action.target)}
              style={{
                display: 'flex', flexDirection: 'column', gap: '12px',
                borderRadius: '12px',
                border: '1px solid #f1f5f9',
                background: '#f8fafc',
                padding: '16px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'box-shadow 0.15s, background 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{
                width: '36px', height: '36px',
                borderRadius: '8px',
                background: action.iconBg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff',
              }}>
                {action.icon}
              </div>
              <div>
                <p style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a', margin: 0 }}>{action.label}</p>
                <p style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>{action.sub}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── Activity + Health ── */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '16px' }} className="lg-grid-2">

        {/* Recent activity */}
        <div style={{
          borderRadius: '16px', border: '1px solid #f1f5f9',
          background: '#fff', padding: '24px',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}>
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', margin: 0 }}>
            Recent Activity
          </p>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: '4px 0 16px' }}>
            Operational timeline
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {activity.map(item => (
              <div key={item.label} style={{
                display: 'flex', alignItems: 'flex-start', gap: '12px',
                borderRadius: '12px', padding: '12px 16px',
                background: item.bg,
              }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.dot, flexShrink: 0, marginTop: '5px' }} />
                <div>
                  <p style={{ fontSize: '14px', fontWeight: 600, color: item.color, margin: 0 }}>{item.label}</p>
                  <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent bookings */}
        <div style={{
          borderRadius: '16px', border: '1px solid #f1f5f9',
          background: '#fff', padding: '24px',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}>
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', margin: 0 }}>
            Recent Bookings
          </p>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: '4px 0 16px' }}>
            Latest reservations
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {bookings.length === 0 ? (
              <p style={{ fontSize: '14px', color: '#94a3b8', padding: '12px 0' }}>No bookings yet.</p>
            ) : bookings.slice(0, 5).map(booking => {
              const statusColors = {
                CONFIRMED:   { bg: '#eff6ff', color: '#1d4ed8' },
                CHECKED_IN:  { bg: '#f0fdf4', color: '#15803d' },
                CHECKED_OUT: { bg: '#f8fafc', color: '#475569' },
                CANCELLED:   { bg: '#fef2f2', color: '#b91c1c' },
              }
              const sc = statusColors[booking.status] || { bg: '#f8fafc', color: '#475569' }
              return (
                <div key={booking.id} style={{
                  display: 'flex', alignItems: 'flex-start', gap: '12px',
                  borderRadius: '12px', padding: '12px 16px',
                  background: sc.bg,
                }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: sc.color, flexShrink: 0, marginTop: '5px' }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '14px', fontWeight: 600, color: sc.color, margin: 0 }}>
                      Room {booking.room?.roomNumber || '—'} - {booking.guest?.fullName || booking.guest?.firstName + ' ' + booking.guest?.lastName || 'Guest'}
                    </p>
                    <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>
                      {booking.checkInDate ? new Date(booking.checkInDate).toLocaleDateString() : '—'} → {booking.checkOutDate ? new Date(booking.checkOutDate).toLocaleDateString() : '—'}
                    </p>
                  </div>
                  <span style={{
                    fontSize: '11px', fontWeight: 600, color: sc.color,
                    textTransform: 'capitalize'
                  }}>
                    {booking.status.toLowerCase()}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

      </section>
    </div>
  )
}

export default Dashboard
