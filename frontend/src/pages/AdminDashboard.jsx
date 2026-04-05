import { useEffect, useState } from 'react'
import { roomService, bookingService } from '../services/api'

const card = {
  borderRadius: '16px',
  border: '1px solid #f1f5f9',
  background: '#fff',
  padding: '20px',
  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
}

const AdminDashboard = ({ onNavigate, profile }) => {
  const [stats, setStats] = useState({ totalRooms: 0, availableRooms: 0, bookedRooms: 0, revenue: 0 })
  const [bookings, setBookings] = useState([])

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    try {
      const [roomsRes, bookingsRes] = await Promise.all([
        roomService.getAllRooms(),
        bookingService.getAllBookings(),
      ])
      const rooms = roomsRes.data || []
      const bks = bookingsRes.data || []
      setBookings(bks)
      setStats({
        totalRooms: rooms.length,
        availableRooms: rooms.filter(r => r.status === 'AVAILABLE').length,
        bookedRooms: rooms.filter(r => r.status === 'OCCUPIED').length,
        revenue: bks.reduce((sum, b) => sum + (b.totalAmount || 0), 0),
      })
    } catch (e) { console.error(e) }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Hero */}
      <section style={{ position: 'relative', overflow: 'hidden', borderRadius: '16px', background: 'linear-gradient(135deg, #4f46e5 0%, #4338ca 50%, #0369a1 100%)', color: '#fff', boxShadow: '0 8px 24px rgba(79,70,229,0.25)', padding: '28px 32px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ minWidth: 0, maxWidth: '480px' }}>
            <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c7d2fe', margin: 0 }}>
              Admin Dashboard
            </p>
            <h2 style={{ fontSize: '26px', fontWeight: 800, lineHeight: 1.25, margin: '6px 0 0' }}>
              Welcome back, {profile?.name}
            </h2>
            <p style={{ marginTop: '8px', fontSize: '14px', color: '#c7d2fe', lineHeight: 1.6 }}>
              Manage rooms, guests, and bookings from one place.
            </p>
            <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <button type="button" onClick={() => onNavigate('rooms')}
                style={{ borderRadius: '10px', background: '#fff', padding: '10px 20px', fontSize: '14px', fontWeight: 600, color: '#4f46e5', border: 'none', cursor: 'pointer' }}>
                Manage Rooms
              </button>
              <button type="button" onClick={() => onNavigate('bookings')}
                style={{ borderRadius: '10px', border: '1px solid rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.1)', padding: '10px 20px', fontSize: '14px', fontWeight: 600, color: '#fff', cursor: 'pointer' }}>
                View Bookings
              </button>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexShrink: 0, flexWrap: 'wrap' }}>
            {[
              { label: 'Total Rooms',  value: stats.totalRooms },
              { label: 'Available',    value: stats.availableRooms },
              { label: 'Revenue',      value: `$${stats.revenue.toFixed(0)}` },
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
          { label: 'Total Rooms',    value: stats.totalRooms,     sub: 'All inventory',       bg: '#6366f1', text: '#4338ca' },
          { label: 'Available',      value: stats.availableRooms, sub: 'Ready to book',       bg: '#10b981', text: '#047857' },
          { label: 'Occupied',       value: stats.bookedRooms,    sub: 'Currently booked',    bg: '#0ea5e9', text: '#0369a1' },
          { label: 'Total Revenue',  value: `$${stats.revenue.toFixed(0)}`, sub: 'All bookings', bg: '#f59e0b', text: '#b45309' },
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

      {/* Recent bookings + System status */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '16px' }} className="lg-grid-2">

        {/* Recent bookings */}
        <div style={{ ...card }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div>
              <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', margin: 0 }}>Recent Activity</p>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: '4px 0 0' }}>Recent Bookings</h3>
            </div>
            <button type="button" onClick={() => onNavigate('bookings')}
              style={{ borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', padding: '6px 14px', fontSize: '12px', fontWeight: 600, color: '#475569', cursor: 'pointer' }}>
              View all →
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {bookings.length === 0 ? (
              <p style={{ fontSize: '14px', color: '#94a3b8', padding: '12px 0' }}>No bookings yet.</p>
            ) : bookings.slice(0, 5).map(b => {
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
                      {b.guest?.firstName} {b.guest?.lastName}
                    </p>
                    <p style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>
                      Room {b.room?.roomNumber || '—'}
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

        {/* System status */}
        <div style={{ ...card }}>
          <div style={{ marginBottom: '16px' }}>
            <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', margin: 0 }}>System</p>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: '4px 0 0' }}>System Status</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { label: 'Database',    color: '#10b981' },
              { label: 'API Server',  color: '#10b981' },
              { label: 'Frontend',    color: '#0ea5e9' },
            ].map(s => (
              <div key={s.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '10px', background: '#f8fafc', padding: '12px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: s.color, display: 'inline-block' }} />
                  <span style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a' }}>{s.label}</span>
                </div>
                <span style={{ fontSize: '11px', fontWeight: 600, borderRadius: '9999px', padding: '3px 10px', background: '#f0fdf4', color: '#15803d' }}>Active</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default AdminDashboard
