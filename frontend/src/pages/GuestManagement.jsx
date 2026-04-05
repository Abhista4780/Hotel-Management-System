import { useState, useEffect } from 'react'
import { guestService } from '../services/api'

const card = {
  borderRadius: '16px',
  border: '1px solid #f1f5f9',
  background: '#fff',
  padding: '20px',
  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
}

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

function GuestManagement() {
  const [guests, setGuests] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingGuest, setEditingGuest] = useState(null)
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phoneNumber: '', idProof: '', address: ''
  })

  useEffect(() => { fetchGuests() }, [])

  const fetchGuests = async () => {
    try {
      const res = await guestService.getAllGuests()
      setGuests(res.data || [])
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      editingGuest
        ? await guestService.updateGuest(editingGuest.id, formData)
        : await guestService.createGuest(formData)
      fetchGuests()
      resetForm()
    } catch (e) { console.error(e); alert('Error saving guest.') }
  }

  const handleEdit = (guest) => {
    setEditingGuest(guest)
    setFormData({
      firstName: guest.firstName, lastName: guest.lastName,
      email: guest.email, phoneNumber: guest.phoneNumber,
      idProof: guest.idProof || '', address: guest.address || ''
    })
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this guest?')) return
    try { await guestService.deleteGuest(id); fetchGuests() }
    catch (e) { console.error(e); alert('Error deleting guest.') }
  }

  const resetForm = () => {
    setFormData({ firstName: '', lastName: '', email: '', phoneNumber: '', idProof: '', address: '' })
    setEditingGuest(null)
    setShowForm(false)
  }

  const handleInputChange = (e) =>
    setFormData(p => ({ ...p, [e.target.name]: e.target.value }))

  if (loading) {
    return (
      <div style={{ ...card, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '200px' }}>
        <p style={{ fontSize: '14px', color: '#94a3b8' }}>Loading guests…</p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Header */}
      <div style={{ ...card, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
        <div>
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6366f1', margin: 0 }}>
            Guest Management
          </p>
          <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0' }}>
            Manage all guests
          </h2>
          <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
            Register, update, and manage hotel guest records.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          style={{ borderRadius: '10px', background: '#4f46e5', padding: '10px 20px', fontSize: '14px', fontWeight: 600, color: '#fff', border: 'none', cursor: 'pointer' }}
          onMouseEnter={e => e.currentTarget.style.background = '#4338ca'}
          onMouseLeave={e => e.currentTarget.style.background = '#4f46e5'}
        >
          + Add Guest
        </button>
      </div>

      {/* Modal */}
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
                <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                  {editingGuest ? 'Edit guest' : 'Add new guest'}
                </h2>
                <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>Admin guest panel</p>
              </div>
              <button type="button" onClick={resetForm}
                style={{ width: '32px', height: '32px', borderRadius: '8px', border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: '16px', height: '16px', color: '#6b7280' }}>
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            {/* Modal form */}
            <form onSubmit={handleSubmit} style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

              {/* First + Last name */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={labelStyle}>First Name</label>
                  <input type="text" name="firstName" value={formData.firstName}
                    onChange={handleInputChange} required placeholder="Enter first name" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Last Name</label>
                  <input type="text" name="lastName" value={formData.lastName}
                    onChange={handleInputChange} required placeholder="Enter last name" style={inputStyle} />
                </div>
              </div>

              {/* Email */}
              <div>
                <label style={labelStyle}>Email Address</label>
                <input type="email" name="email" value={formData.email}
                  onChange={handleInputChange} required placeholder="guest@example.com" style={inputStyle} />
              </div>

              {/* Phone */}
              <div>
                <label style={labelStyle}>Phone Number</label>
                <input type="tel" name="phoneNumber" value={formData.phoneNumber}
                  onChange={handleInputChange} required pattern="[0-9]{10}" placeholder="1234567890" style={inputStyle} />
              </div>

              {/* ID Proof */}
              <div>
                <label style={labelStyle}>ID Proof</label>
                <input type="text" name="idProof" value={formData.idProof}
                  onChange={handleInputChange} placeholder="Driver's License, Passport, etc." style={inputStyle} />
              </div>

              {/* Address */}
              <div>
                <label style={labelStyle}>Address</label>
                <textarea name="address" value={formData.address}
                  onChange={handleInputChange} rows="3" placeholder="Enter full address"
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
                  {editingGuest ? 'Update Guest' : 'Create Guest'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Guests table */}
      <div style={{ ...card, padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                {['Guest', 'Contact', 'ID / Address', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guests.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ padding: '48px', textAlign: 'center', color: '#94a3b8', fontSize: '14px' }}>
                    No guests found. Add your first guest.
                  </td>
                </tr>
              ) : guests.map(guest => (
                <tr key={guest.id} style={{ borderBottom: '1px solid #f1f5f9' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#fafafa'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #0ea5e9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, color: '#fff', flexShrink: 0 }}>
                        {guest.firstName.charAt(0)}{guest.lastName.charAt(0)}
                      </div>
                      <div>
                        <p style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a', margin: 0 }}>{guest.firstName} {guest.lastName}</p>
                        <p style={{ fontSize: '12px', color: '#94a3b8', margin: '2px 0 0' }}>#{guest.id}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <p style={{ fontSize: '14px', fontWeight: 500, color: '#0f172a', margin: 0 }}>{guest.email}</p>
                    <p style={{ fontSize: '12px', color: '#64748b', margin: '2px 0 0' }}>{guest.phoneNumber}</p>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <p style={{ fontSize: '14px', color: '#475569', margin: 0 }}>{guest.idProof || '—'}</p>
                    {guest.address && <p style={{ fontSize: '12px', color: '#94a3b8', margin: '2px 0 0', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{guest.address}</p>}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => handleEdit(guest)}
                        style={{ borderRadius: '8px', border: '1px solid #e2e8f0', padding: '6px 12px', fontSize: '12px', fontWeight: 600, color: '#475569', background: '#fff', cursor: 'pointer' }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.color = '#4f46e5' }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#475569' }}
                      >
                        Edit
                      </button>
                      <button onClick={() => handleDelete(guest.id)}
                        style={{ borderRadius: '8px', background: '#fef2f2', padding: '6px 12px', fontSize: '12px', fontWeight: 600, color: '#b91c1c', border: 'none', cursor: 'pointer' }}
                        onMouseEnter={e => e.currentTarget.style.background = '#fee2e2'}
                        onMouseLeave={e => e.currentTarget.style.background = '#fef2f2'}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default GuestManagement
