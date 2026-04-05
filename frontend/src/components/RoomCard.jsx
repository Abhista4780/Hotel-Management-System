const RoomCard = ({ room, onEdit, onDelete }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'AVAILABLE':
        return { bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-green-100' }
      case 'OCCUPIED':
        return { bg: 'bg-red-50', text: 'text-red-700', badge: 'bg-red-100' }
      case 'MAINTENANCE':
        return { bg: 'bg-yellow-50', text: 'text-yellow-700', badge: 'bg-yellow-100' }
      default:
        return { bg: 'bg-gray-50', text: 'text-gray-700', badge: 'bg-gray-100' }
    }
  }

  const statusColor = getStatusColor(room.status)

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-all duration-200 hover:scale-[1.01]">
      {/* Header with Room Number and Status */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Room</p>
          <h3 className="text-2xl font-bold text-gray-900 mt-1">{room.roomNumber}</h3>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor.badge} ${statusColor.text}`}>
          {room.status}
        </span>
      </div>

      {/* Room Type */}
      <div className="mb-4">
        <p className="text-sm font-semibold text-gray-900">{room.roomType}</p>
      </div>

      {/* Price and Capacity */}
      <div className="flex items-center justify-between mb-5 pb-5 border-b border-gray-200">
        <div>
          <p className="text-xs text-gray-500 mb-1">Price per night</p>
          <p className="text-xl font-bold text-indigo-600">${room.price?.toFixed(2) || '0.00'}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500 mb-1">Capacity</p>
          <div className="flex items-center gap-1">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-600">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
            <span className="font-semibold text-gray-900">{room.capacity}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onEdit?.(room)}
          className="flex-1 px-3 py-2 text-sm font-medium text-indigo-600 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete?.(room.id)}
          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          title="Delete room"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default RoomCard
