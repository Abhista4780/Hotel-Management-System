import { useEffect, useState } from 'react'
import { guestService, roomService } from '../services/api'
import { useBooking } from '../components/BookingContext'

function Dashboard({ onNavigate, activeTab = 'dashboard' }) {
  const [stats, setStats] = useState({
    totalGuests: 0,
    totalRooms: 0,
    availableRooms: 0,
    occupiedRooms: 0,
    loading: true,
  })
  const [rooms, setRooms] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const { bookings, fetchBookings } = useBooking()

  useEffect(() => {
    fetchData()
    fetchBookings()
  }, [])

  const fetchData = async () => {
    try {
      const [gR, rR] = await Promise.all([
        guestService.getAllGuests(),
        roomService.getAllRooms(),
      ])
      const roomsData = rR.data || []
      setRooms(roomsData)
      setStats({
        totalGuests: (gR.data || []).length,
        totalRooms: roomsData.length,
        availableRooms: roomsData.filter(r => r.status === 'AVAILABLE').length,
        occupiedRooms: roomsData.filter(r => r.status === 'OCCUPIED').length,
        loading: false,
      })
    } catch {
      setStats(s => ({ ...s, loading: false }))
    }
  }

  const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0)

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.roomNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         room.roomType.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === 'all' || room.status === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen bg-slate-50 font-['Inter',sans-serif]">
      {/* Decorative Background Blob */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-linear-to-br from-orange-200/30 to-pink-200/30 rounded-full blur-3xl -z-10" />
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-linear-to-tr from-blue-200/20 to-purple-200/20 rounded-full blur-3xl -z-10" />

      {/* Top Navbar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Left: Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-200">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900">Hotel Admin</h1>
                <p className="text-xs text-slate-500">Management Portal</p>
              </div>
            </div>

            {/* Center: Navigation Tabs */}
            <div className="hidden md:flex items-center gap-2">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: '📊' },
                { id: 'guests', label: 'Guests', icon: '👥' },
                { id: 'rooms', label: 'Rooms', icon: '🏨' },
                { id: 'bookings', label: 'Bookings', icon: '📅' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => onNavigate?.(tab.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-indigo-500 text-white shadow-md'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
              <button className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-all">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <button className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-all">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-200 cursor-pointer">
                A
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h2>
          <p className="text-slate-500">Welcome back! Here's what's happening today.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Rooms', value: stats.totalRooms, icon: '🏨', color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50' },
            { label: 'Available', value: stats.availableRooms, icon: '✅', color: 'from-green-500 to-emerald-500', bg: 'bg-green-50' },
            { label: 'Occupied', value: stats.occupiedRooms, icon: '🔑', color: 'from-orange-500 to-red-500', bg: 'bg-orange-50' },
            { label: 'Revenue', value: `$${totalRevenue.toFixed(0)}`, icon: '💰', color: 'from-purple-500 to-pink-500', bg: 'bg-purple-50' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md hover:scale-[1.02] transition-all duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center text-2xl`}>
                  {stat.icon}
                </div>
              </div>
              <p className="text-slate-500 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-900">{stats.loading ? '—' : stat.value}</p>
            </div>
          ))}
        </div>

        {/* Room Management Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          
          {/* Section Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Room Management</h3>
              <p className="text-sm text-slate-500 mt-1">{filteredRooms.length} rooms found</p>
            </div>
            <button 
              onClick={() => onNavigate?.('rooms')}
              className="px-5 py-2.5 bg-linear-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-indigo-200 transition-all duration-200"
            >
              + Add Room
            </button>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by room number or type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            >
              <option value="all">All Status</option>
              <option value="AVAILABLE">Available</option>
              <option value="OCCUPIED">Occupied</option>
              <option value="MAINTENANCE">Maintenance</option>
            </select>
          </div>

          {/* Room Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRooms.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-slate-400">No rooms found</p>
              </div>
            ) : filteredRooms.map((room) => (
              <div key={room.id} className="bg-slate-50 rounded-xl p-5 border border-slate-200 hover:shadow-md hover:scale-[1.01] transition-all duration-200">
                
                {/* Room Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-slate-500">#{room.roomNumber}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        room.status === 'AVAILABLE' ? 'bg-green-100 text-green-700' :
                        room.status === 'OCCUPIED' ? 'bg-red-100 text-red-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {room.status}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900">{room.roomType}</h4>
                  </div>
                </div>

                {/* Room Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">Price</span>
                    <span className="text-lg font-bold text-indigo-600">${room.price}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">Capacity</span>
                    <span className="text-sm font-medium text-slate-700">{room.maxOccupancy} guests</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t border-slate-200">
                  <button className="flex-1 px-3 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-all">
                    Edit
                  </button>
                  <button className="w-10 h-10 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all flex items-center justify-center">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="mt-8 bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Recent Bookings</h3>
              <p className="text-sm text-slate-500 mt-1">{bookings.length} total reservations</p>
            </div>
            <button 
              onClick={() => onNavigate?.('bookings')}
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              View all →
            </button>
          </div>

          <div className="space-y-3">
            {bookings.length === 0 ? (
              <p className="text-center text-slate-400 py-8">No bookings yet</p>
            ) : bookings.slice(0, 5).map((booking) => {
              const statusColors = {
                CONFIRMED: 'bg-blue-100 text-blue-700',
                CHECKED_IN: 'bg-green-100 text-green-700',
                CHECKED_OUT: 'bg-slate-100 text-slate-700',
                CANCELLED: 'bg-red-100 text-red-700',
              }
              return (
                <div key={booking.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                      {booking.room?.roomNumber || '—'}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">
                        {booking.guest?.firstName} {booking.guest?.lastName}
                      </p>
                      <p className="text-sm text-slate-500">
                        {booking.checkInDate ? new Date(booking.checkInDate).toLocaleDateString() : '—'} → {booking.checkOutDate ? new Date(booking.checkOutDate).toLocaleDateString() : '—'}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[booking.status] || 'bg-slate-100 text-slate-700'}`}>
                    {booking.status}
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

export default Dashboard