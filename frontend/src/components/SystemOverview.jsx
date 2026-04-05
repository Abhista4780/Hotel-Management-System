import { useEffect, useState } from 'react'
import { roomService, bookingService, guestService } from '../services/api'

const card = {
  borderRadius: '16px',
  border: '1px solid #f1f5f9',
  background: '#fff',
  padding: '20px',
  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
}

function SystemOverview() {
  const [stats, setStats] = useState({
    rooms: [],
    bookings: [],
    guests: [],
    loading: true
  })

  useEffect(() => {
    fetchAllData()
  }, [])

  const fetchAllData = async () => {
    try {
      const [roomsRes, bookingsRes, guestsRes] = await Promise.all([
        roomService.getAllRooms(),
        bookingService.getAllBookings(),
        guestService.getAllGuests()
      ])
      
      setStats({
        rooms: roomsRes.data || [],
        bookings: bookingsRes.data || [],
        guests: guestsRes.data || [],
        loading: false
      })
    } catch (error) {
      console.error('Failed to fetch data:', error)
      setStats(prev => ({ ...prev, loading: false }))
    }
  }

  if (stats.loading) {
    return (
      <div style={{ ...card, textAlign: 'center', padding: '48px' }}>
        <p style={{ fontSize: '16px', color: '#64748b' }}>Loading system overview...</p>
      </div>
    )
  }

  // Calculate statistics
  const roomsByType = stats.rooms.reduce((acc, room) => {
    acc[room.roomType] = (acc[room.roomType] || 0) + 1
    return acc
  }, {})

  const roomsByStatus = stats.rooms.reduce((acc, room) => {
    acc[room.status] = (acc[room.status] || 0) + 1
    return acc
  }, {})

  const bookingsByStatus = stats.bookings.reduce((acc, booking) => {
    acc[booking.status] = (acc[booking.status] || 0) + 1
    return acc
  }, {})

  const totalRevenue = stats.bookings
    .filter(b => b.status !== 'CANCELLED')
    .reduce((sum, b) => sum + (b.totalAmount || 0), 0)

  const avgRoomPrice = stats.rooms.length > 0 
    ? stats.rooms.reduce((sum, r) => sum + r.price, 0) / stats.rooms.length 
    : 0

  const occupancyRate = stats.rooms.length > 0 
    ? Math.round((roomsByStatus.OCCUPIED || 0) / stats.rooms.length * 100) 
    : 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div style={{ ...card }}>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px' }}>
          🏨 Hotel Management System - Complete Overview
        </h1>
        <p style={{ fontSize: '16px', color: '#64748b', margin: 0 }}>
          Comprehensive system demonstration with {stats.rooms.length} rooms, {stats.guests.length} guests, and {stats.bookings.length} bookings
        </p>
      </div>

      {/* Key Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }} className="lg-grid-4">
        {[
          { label: 'Total Rooms', value: stats.rooms.length, color: '#6366f1', icon: '🏠' },
          { label: 'Total Guests', value: stats.guests.length, color: '#10b981', icon: '👥' },
          { label: 'Total Bookings', value: stats.bookings.length, color: '#f59e0b', icon: '📅' },
          { label: 'Occupancy Rate', value: `${occupancyRate}%`, color: '#ef4444', icon: '📊' }
        ].map(metric => (
          <div key={metric.label} style={{ ...card, textAlign: 'center' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>{metric.icon}</div>
            <p style={{ fontSize: '32px', fontWeight: 800, color: metric.color, margin: '0 0 4px' }}>
              {metric.value}
            </p>
            <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>{metric.label}</p>
          </div>
        ))}
      </div>

      {/* Room Analysis */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '16px' }} className="lg-grid-2">
        
        {/* Room Types */}
        <div style={{ ...card }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: '0 0 16px' }}>
            Room Types Distribution
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {Object.entries(roomsByType).map(([type, count]) => (
              <div key={type} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '12px 16px',
                backgroundColor: '#f8fafc',
                borderRadius: '8px'
              }}>
                <span style={{ fontSize: '14px', fontWeight: 600, color: '#374151' }}>{type}</span>
                <span style={{ fontSize: '16px', fontWeight: 700, color: '#6366f1' }}>{count} rooms</span>
              </div>
            ))}
          </div>
        </div>

        {/* Room Status */}
        <div style={{ ...card }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: '0 0 16px' }}>
            Room Status Overview
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {Object.entries(roomsByStatus).map(([status, count]) => {
              const statusColors = {
                AVAILABLE: { bg: '#f0fdf4', color: '#15803d' },
                OCCUPIED: { bg: '#fef2f2', color: '#b91c1c' },
                MAINTENANCE: { bg: '#fffbeb', color: '#b45309' },
                RESERVED: { bg: '#eff6ff', color: '#1d4ed8' }
              }
              const style = statusColors[status] || { bg: '#f8fafc', color: '#64748b' }
              
              return (
                <div key={status} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '12px 16px',
                  backgroundColor: style.bg,
                  borderRadius: '8px'
                }}>
                  <span style={{ fontSize: '14px', fontWeight: 600, color: style.color }}>{status}</span>
                  <span style={{ fontSize: '16px', fontWeight: 700, color: style.color }}>{count} rooms</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Booking Analysis */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '16px' }} className="lg-grid-2">
        
        {/* Booking Status */}
        <div style={{ ...card }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: '0 0 16px' }}>
            Booking Status Breakdown
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {Object.entries(bookingsByStatus).map(([status, count]) => {
              const statusColors = {
                CONFIRMED: { bg: '#eff6ff', color: '#1d4ed8' },
                CHECKED_IN: { bg: '#f0fdf4', color: '#15803d' },
                CHECKED_OUT: { bg: '#f8fafc', color: '#64748b' },
                CANCELLED: { bg: '#fef2f2', color: '#b91c1c' }
              }
              const style = statusColors[status] || { bg: '#f8fafc', color: '#64748b' }
              
              return (
                <div key={status} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '12px 16px',
                  backgroundColor: style.bg,
                  borderRadius: '8px'
                }}>
                  <span style={{ fontSize: '14px', fontWeight: 600, color: style.color }}>{status.replace('_', ' ')}</span>
                  <span style={{ fontSize: '16px', fontWeight: 700, color: style.color }}>{count} bookings</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Financial Overview */}
        <div style={{ ...card }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: '0 0 16px' }}>
            Financial Overview
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              padding: '12px 16px',
              backgroundColor: '#f0fdf4',
              borderRadius: '8px'
            }}>
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#15803d' }}>Total Revenue</span>
              <span style={{ fontSize: '18px', fontWeight: 700, color: '#15803d' }}>${totalRevenue.toFixed(2)}</span>
            </div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              padding: '12px 16px',
              backgroundColor: '#eff6ff',
              borderRadius: '8px'
            }}>
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#1d4ed8' }}>Avg Room Price</span>
              <span style={{ fontSize: '18px', fontWeight: 700, color: '#1d4ed8' }}>${avgRoomPrice.toFixed(2)}/night</span>
            </div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              padding: '12px 16px',
              backgroundColor: '#faf5ff',
              borderRadius: '8px'
            }}>
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#7c3aed' }}>Active Bookings Value</span>
              <span style={{ fontSize: '18px', fontWeight: 700, color: '#7c3aed' }}>
                ${stats.bookings
                  .filter(b => b.status === 'CONFIRMED' || b.status === 'CHECKED_IN')
                  .reduce((sum, b) => sum + (b.totalAmount || 0), 0)
                  .toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sample Room Showcase */}
      <div style={{ ...card }}>
        <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: '0 0 16px' }}>
          Sample Room Showcase (First 6 Rooms)
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '12px' }} className="md-grid-2 lg-grid-3">
          {stats.rooms.slice(0, 6).map(room => (
            <div key={room.id} style={{
              padding: '16px',
              border: '1px solid #e5e7eb',
              borderRadius: '12px',
              backgroundColor: '#fafafa'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#111827', margin: 0 }}>
                  Room {room.roomNumber}
                </h4>
                <span style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  padding: '2px 8px',
                  borderRadius: '12px',
                  backgroundColor: room.status === 'AVAILABLE' ? '#dcfce7' : '#fee2e2',
                  color: room.status === 'AVAILABLE' ? '#166534' : '#991b1b'
                }}>
                  {room.status}
                </span>
              </div>
              <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 8px' }}>{room.roomType}</p>
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#059669', margin: 0 }}>
                ${room.price}/night • {room.maxOccupancy} guests
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* System Features */}
      <div style={{ ...card }}>
        <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: '0 0 16px' }}>
          🚀 System Features Demonstrated
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '12px' }} className="md-grid-2">
          {[
            '✅ Complete CRUD operations for Rooms, Guests, and Bookings',
            '✅ Real-time booking system with date validation',
            '✅ Dynamic room availability management',
            '✅ User authentication with role-based access (Admin/Guest)',
            '✅ Responsive dashboard with live statistics',
            '✅ Booking status management (Confirmed → Checked In → Checked Out)',
            '✅ Cancel and delete booking functionality',
            '✅ Global state management with React Context',
            '✅ Modern UI with consistent design system',
            '✅ RESTful API with Spring Boot backend',
            '✅ MySQL database with JPA/Hibernate',
            '✅ Form validation and error handling'
          ].map((feature, index) => (
            <div key={index} style={{
              padding: '12px 16px',
              backgroundColor: '#f0f9ff',
              borderRadius: '8px',
              fontSize: '14px',
              color: '#0c4a6e'
            }}>
              {feature}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SystemOverview