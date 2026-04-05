import { useBooking } from '../components/BookingContext'

const card = {
  borderRadius: '16px',
  border: '1px solid #f1f5f9',
  background: '#fff',
  padding: '24px',
  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
}

function UserProfile({ profile }) {
  const { bookings } = useBooking()
  const totalBookings    = bookings.length
  const activeBookings   = bookings.filter(b => b.status === 'CONFIRMED' || b.status === 'CHECKED_IN').length
  const completedStays   = bookings.filter(b => b.status === 'CHECKED_OUT').length
  const totalSpent       = bookings.reduce((t, b) => t + Number(b.totalAmount || 0), 0)

  const infoRows = [
    { label: 'Full Name',  value: profile?.name  || '—' },
    { label: 'Email',      value: profile?.email || '—' },
    { label: 'Account Type', value: 'Guest' },
    { label: 'Member Since', value: new Date().getFullYear().toString() },
  ]

  const stats = [
    { label: 'Total Bookings',  value: totalBookings,              color: '#6366f1' },
    { label: 'Active Stays',    value: activeBookings,             color: '#22c55e' },
    { label: 'Completed Stays', value: completedStays,             color: '#0ea5e9' },
    { label: 'Total Spent',     value: `$${totalSpent.toFixed(2)}`, color: '#f59e0b' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Profile hero card */}
      <div style={{ ...card, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '24px' }}>
        {/* Avatar */}
        <div style={{
          width: '80px', height: '80px', borderRadius: '50%', flexShrink: 0,
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '32px', fontWeight: 800, color: '#fff',
          boxShadow: '0 4px 16px rgba(99,102,241,0.3)',
        }}>
          {profile?.name?.charAt(0)?.toUpperCase() || '?'}
        </div>

        <div>
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6366f1', margin: 0 }}>
            My Profile
          </p>
          <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0' }}>
            {profile?.name}
          </h2>
          <p style={{ fontSize: '14px', color: '#64748b', marginTop: '2px' }}>
            {profile?.email}
          </p>
          <span style={{ display: 'inline-block', marginTop: '8px', borderRadius: '9999px', padding: '3px 12px', fontSize: '12px', fontWeight: 600, background: '#eff6ff', color: '#1d4ed8' }}>
            Guest Account
          </span>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }} className="lg-grid-4">
        {stats.map(s => (
          <div key={s.label} style={{ ...card, padding: '18px 20px' }}>
            <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8', margin: 0 }}>
              {s.label}
            </p>
            <p style={{ fontSize: '28px', fontWeight: 800, color: s.color, margin: '8px 0 0', lineHeight: 1 }}>
              {s.value}
            </p>
          </div>
        ))}
      </div>

      {/* Info + Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '16px' }} className="lg-grid-2">

        {/* Account info */}
        <div style={{ ...card }}>
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', margin: '0 0 16px' }}>
            Account Information
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {infoRows.map(row => (
              <div key={row.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #f8fafc' }}>
                <p style={{ fontSize: '13px', color: '#94a3b8', margin: 0 }}>{row.label}</p>
                <p style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a', margin: 0 }}>{row.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent bookings summary */}
        <div style={{ ...card }}>
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', margin: '0 0 16px' }}>
            Recent Bookings
          </p>
          {bookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <p style={{ fontSize: '24px', margin: '0 0 8px' }}>🛏️</p>
              <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0 }}>No bookings yet.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {bookings.slice(0, 5).map(b => {
                const statusColors = {
                  CONFIRMED:   '#3b82f6',
                  CHECKED_IN:  '#22c55e',
                  CHECKED_OUT: '#94a3b8',
                  CANCELLED:   '#ef4444',
                }
                return (
                  <div key={b.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '10px', background: '#f8fafc', padding: '10px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: statusColors[b.status] || '#94a3b8', flexShrink: 0 }} />
                      <p style={{ fontSize: '13px', fontWeight: 600, color: '#0f172a', margin: 0 }}>
                        Room {b.room?.roomNumber || '—'}
                      </p>
                    </div>
                    <p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>
                      {b.checkInDate ? new Date(b.checkInDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '—'}
                    </p>
                  </div>
                )
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default UserProfile
