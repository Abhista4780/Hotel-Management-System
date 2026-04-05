import { useEffect, useState } from 'react'
import { roomService } from '../services/api'

const card = {
  borderRadius: '16px',
  border: '1px solid #f1f5f9',
  background: '#fff',
  padding: '20px',
  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
}

const statusStyle = (status) => {
  switch (status) {
    case 'AVAILABLE':   return { background: '#f0fdf4', color: '#15803d' }
    case 'OCCUPIED':    return { background: '#fef2f2', color: '#b91c1c' }
    case 'MAINTENANCE': return { background: '#fffbeb', color: '#b45309' }
    case 'RESERVED':    return { background: '#eff6ff', color: '#1d4ed8' }
    default:            return { background: '#f1f5f9', color: '#64748b' }
  }
}

function RoomManagement() {
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingRoom, setEditingRoom] = useState(null)
  const [formData, setFormData] = useState({
    roomNumber: '', roomType: '', price: '', description: '', maxOccupancy: '',
  })

  const roomTypes    = ['Single', 'Double', 'Suite', 'Deluxe']
  const roomStatuses = ['AVAILABLE', 'OCCUPIED', 'MAINTENANCE', 'RESERVED']

  useEffect(() => { fetchRooms() }, [])

  const fetchRooms = async () => {
    try {
      const res = await roomService.getAllRooms()
      setRooms(res.data || [])
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const data = { ...formData, price: parseFloat(formData.price), maxOccupancy: parseInt(formData.maxOccupancy) }
      editingRoom ? await roomService.updateRoom(editingRoom.id, data) : await roomService.createRoom(data)
      fetchRooms()
      resetForm()
    } catch (e) { console.error(e); alert('Error saving room.') }
  }

  const handleEdit = (room) => {
    setEditingRoom(room)
    setFormData({
      roomNumber: room.roomNumber, roomType: room.roomType,
      price: room.price.toString(), description: room.description || '',
      maxOccupancy: room.maxOccupancy.toString(),
    })
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this room?')) return
    try { await roomService.deleteRoom(id); fetchRooms() }
    catch (e) { console.error(e); alert('Error deleting room.') }
  }

  const handleStatusChange = async (roomId, newStatus) => {
    try { await roomService.updateRoomStatus(roomId, newStatus); fetchRooms() }
    catch (e) { console.error(e); alert('Error updating status.') }
  }

  const resetForm = () => {
    setFormData({ roomNumber: '', roomType: '', price: '', description: '', maxOccupancy: '' })
    setEditingRoom(null)
    setShowForm(false)
  }

  const available = rooms.filter(r => r.status === 'AVAILABLE')

  if (loading) {
    return (
      <div style={{ ...card, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '200px' }}>
        <p style={{ fontSize: '14px', color: '#94a3b8' }}>Loading rooms…</p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Header */}
      <div style={{ ...card, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
        <div>
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6366f1', margin: 0 }}>
            Room Management
          </p>
          <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0' }}>
            Manage all rooms
          </h2>
          <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
            Add, edit, update status, or remove rooms.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ borderRadius: '10px', border: '1px solid #bbf7d0', background: '#f0fdf4', padding: '8px 16px', fontSize: '14px', fontWeight: 600, color: '#15803d' }}>
            {available.length} available
          </span>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            style={{ borderRadius: '10px', background: '#4f46e5', padding: '10px 20px', fontSize: '14px', fontWeight: 600, color: '#fff', border: 'none', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.background = '#4338ca'}
            onMouseLeave={e => e.currentTarget.style.background = '#4f46e5'}
          >
            + Add Room
          </button>
        </div>
      </div>

      {/* Modal */}
      {showForm && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(15,23,42,0.45)', backdropFilter: 'blur(4px)', padding: '24px' }}>
          <div style={{ width: '100%', maxWidth: '560px', ...card, padding: '32px', boxShadow: '0 30px 80px rgba(15,23,42,0.24)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
              <div>
                <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', margin: 0 }}>Room form</p>
                <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0' }}>
                  {editingRoom ? 'Edit room' : 'Add new room'}
                </h3>
              </div>
              <button type="button" onClick={resetForm}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px', color: '#94a3b8', lineHeight: 1 }}>✕</button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569' }}>Room Number</label>
                  <input type="text" name="roomNumber" value={formData.roomNumber}
                    onChange={e => setFormData(p => ({ ...p, roomNumber: e.target.value }))} required
                    placeholder="e.g. 101"
                    style={{ borderRadius: '10px', border: '1px solid #e2e8f0', padding: '10px 14px', fontSize: '14px', outline: 'none' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569' }}>Room Type</label>
                  <select name="roomType" value={formData.roomType}
                    onChange={e => setFormData(p => ({ ...p, roomType: e.target.value }))} required
                    style={{ borderRadius: '10px', border: '1px solid #e2e8f0', padding: '10px 14px', fontSize: '14px', outline: 'none', background: '#fff' }}>
                    <option value="">Select type</option>
                    {roomTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569' }}>Price / Night</label>
                  <input type="number" name="price" value={formData.price}
                    onChange={e => setFormData(p => ({ ...p, price: e.target.value }))} required min="0" step="0.01"
                    placeholder="0.00"
                    style={{ borderRadius: '10px', border: '1px solid #e2e8f0', padding: '10px 14px', fontSize: '14px', outline: 'none' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569' }}>Max Occupancy</label>
                  <input type="number" name="maxOccupancy" value={formData.maxOccupancy}
                    onChange={e => setFormData(p => ({ ...p, maxOccupancy: e.target.value }))} required min="1"
                    placeholder="1"
                    style={{ borderRadius: '10px', border: '1px solid #e2e8f0', padding: '10px 14px', fontSize: '14px', outline: 'none' }} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569' }}>Description</label>
                <textarea name="description" value={formData.description}
                  onChange={e => setFormData(p => ({ ...p, description: e.target.value }))} rows="3"
                  placeholder="Short room description…"
                  style={{ borderRadius: '10px', border: '1px solid #e2e8f0', padding: '10px 14px', fontSize: '14px', outline: 'none', resize: 'vertical' }} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', paddingTop: '8px', borderTop: '1px solid #f1f5f9' }}>
                <button type="button" onClick={resetForm}
                  style={{ borderRadius: '10px', border: '1px solid #e2e8f0', padding: '10px 20px', fontSize: '14px', fontWeight: 600, color: '#475569', background: '#fff', cursor: 'pointer' }}>
                  Cancel
                </button>
                <button type="submit"
                  style={{ borderRadius: '10px', background: '#4f46e5', padding: '10px 20px', fontSize: '14px', fontWeight: 600, color: '#fff', border: 'none', cursor: 'pointer' }}>
                  {editingRoom ? 'Update Room' : 'Create Room'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Room Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '16px' }} className="sm-grid-2 lg-grid-3">
        {rooms.length === 0 ? (
          <div style={{ gridColumn: '1/-1', ...card, textAlign: 'center', padding: '48px' }}>
            <p style={{ fontSize: '14px', color: '#94a3b8' }}>No rooms found. Add your first room.</p>
          </div>
        ) : rooms.map(room => {
          const ss = statusStyle(room.status)
          return (
            <article key={room.id} style={{ ...card, display: 'flex', flexDirection: 'column' }}>

              {/* Top: room number + type + status badge */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                <div>
                  <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', margin: 0 }}>
                    Room {room.roomNumber}
                  </p>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', margin: '4px 0 0' }}>
                    {room.roomType}
                  </h3>
                </div>
                <span style={{ borderRadius: '9999px', padding: '2px 10px', flexShrink: 0, fontSize: '12px', fontWeight: 600, ...ss }}>
                  {room.status}
                </span>
              </div>

              {/* Info rows */}
              <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[['Nightly rate', `$${room.price}`], ['Capacity', `${room.maxOccupancy} guests`]].map(([label, val]) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '10px', background: '#f8fafc', padding: '10px 16px', fontSize: '14px' }}>
                    <span style={{ color: '#64748b' }}>{label}</span>
                    <span style={{ fontWeight: 700, color: '#0f172a' }}>{val}</span>
                  </div>
                ))}
              </div>

              {/* Description */}
              {room.description && (
                <p style={{ marginTop: '12px', fontSize: '12px', color: '#94a3b8', lineHeight: 1.6 }}>{room.description}</p>
              )}

              {/* Admin actions */}
              <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {/* Status dropdown */}
                <select
                  value={room.status}
                  onChange={e => handleStatusChange(room.id, e.target.value)}
                  style={{ width: '100%', borderRadius: '10px', border: '1px solid #e2e8f0', padding: '10px 14px', fontSize: '14px', color: '#0f172a', background: '#f8fafc', cursor: 'pointer', outline: 'none' }}
                >
                  {roomStatuses.map(s => <option key={s} value={s}>{s}</option>)}
                </select>

                {/* Edit / Delete */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => handleEdit(room)}
                    style={{ padding: '10px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', fontSize: '14px', fontWeight: 600, color: '#475569', cursor: 'pointer' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.color = '#4f46e5' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#475569' }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(room.id)}
                    style={{ padding: '10px', borderRadius: '10px', border: 'none', background: '#fef2f2', fontSize: '14px', fontWeight: 600, color: '#b91c1c', cursor: 'pointer' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#fee2e2'}
                    onMouseLeave={e => e.currentTarget.style.background = '#fef2f2'}
                  >
                    Delete
                  </button>
                </div>
              </div>

            </article>
          )
        })}
      </div>
    </div>
  )
}

export default RoomManagement
