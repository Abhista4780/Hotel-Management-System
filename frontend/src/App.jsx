import { useEffect, useState } from 'react'
import { BookingProvider } from './components/BookingContext'
import GuestManagement from './pages/GuestManagement'
import RoomManagement from './pages/RoomManagement'
import BookingManagement from './pages/BookingManagement'
import AdminDashboard from './pages/AdminDashboard'
import UserPortal from './pages/UserPortal'
import ProtectedRoute from './components/ProtectedRoute'
import { authService } from './services/api'
import { SESSION_KEY } from './constants'

const adminTabs = [
  { id: 'dashboard', name: 'Dashboard', icon: (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
      <path d="M2 10a8 8 0 1116 0A8 8 0 012 10zm8-5a1 1 0 011 1v3.586l2.707 2.707a1 1 0 01-1.414 1.414l-3-3A1 1 0 019 10V6a1 1 0 011-1z"/>
    </svg>
  )},
  { id: 'guests', name: 'Guests', icon: (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
    </svg>
  )},
  { id: 'rooms', name: 'Rooms', icon: (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
    </svg>
  )},
  { id: 'bookings', name: 'Bookings', icon: (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
    </svg>
  )},
]

const userTabs = [
  { id: 'overview', name: 'Overview', icon: (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
    </svg>
  )},
  { id: 'rooms', name: 'Rooms', icon: (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
      <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"/>
    </svg>
  )},
  { id: 'my-bookings', name: 'My Bookings', icon: (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
    </svg>
  )},
  { id: 'profile', name: 'Profile', icon: (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
    </svg>
  )},
]

const emptyAuthForm = { fullName: '', email: '', password: '' }

function App() {
  const [session, setSession] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [authMode, setAuthMode] = useState('login')
  const [authForm, setAuthForm] = useState(emptyAuthForm)
  const [authError, setAuthError] = useState('')
  const [authLoading, setAuthLoading] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    const token  = localStorage.getItem('hotel-jwt-token')
    const stored = localStorage.getItem(SESSION_KEY)
    if (!token || !stored) return
    try {
      const parsed = JSON.parse(stored)
      if (!parsed.role || !parsed.email) {
        localStorage.removeItem(SESSION_KEY)
        localStorage.removeItem('hotel-jwt-token')
        return
      }
      setSession(parsed)
      setActiveTab(parsed.role === 'admin' ? 'dashboard' : 'overview')
    } catch {
      localStorage.removeItem(SESSION_KEY)
      localStorage.removeItem('hotel-jwt-token')
    }
  }, [])

  const handleAuthChange = (e) =>
    setAuthForm((c) => ({ ...c, [e.target.name]: e.target.value }))

  const handleAuthSubmit = async (e) => {
    e.preventDefault()
    setAuthError('')
    setAuthLoading(true)

    try {
      const payload = {
        email:    authForm.email.trim().toLowerCase(),
        password: authForm.password,
        fullName: authForm.fullName.trim(),
      }

      const res = authMode === 'signup'
        ? await authService.register(payload)
        : await authService.login(payload)

      // res is the parsed JSON: { token, email, fullName, role }
      localStorage.setItem('hotel-jwt-token', res.token)

      const nextSession = {
        name:  res.fullName,
        email: res.email,
        role:  res.role,
      }
      localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession))
      setSession(nextSession)
      setActiveTab(res.role === 'admin' ? 'dashboard' : 'overview')
      setAuthForm(emptyAuthForm)
    } catch (err) {
      setAuthError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setAuthLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY)
    localStorage.removeItem('hotel-jwt-token')
    setSession(null)
    setAuthMode('login')
    setActiveTab('overview')
  }

  const renderAdminContent = () => (
    <ProtectedRoute role="admin">
      {(() => {
        switch (activeTab) {
          case 'guests':   return <GuestManagement />
          case 'rooms':    return <RoomManagement />
          case 'bookings': return <BookingManagement />
          default:         return <AdminDashboard activeTab={activeTab} onNavigate={setActiveTab} profile={session} />
        }
      })()}
    </ProtectedRoute>
  )

  const renderContent = () => {
    return <UserPortal view={activeTab} onNavigate={setActiveTab} profile={session} />
  }

  /* ── Auth screen ── */
  if (!session) {
    return (
      <div className="auth-page">
        {/* Left branding panel — hidden on mobile */}
        <div className="auth-panel">
          <div className="auth-panel-inner">
            <div className="auth-brand-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" className="w-9 h-9">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
              </svg>
            </div>
            <h2 className="auth-panel-title">Hotel Management System</h2>
            <p className="auth-panel-sub">A complete platform to manage rooms, guests, and bookings — all in one place.</p>
            <ul className="auth-feature-list">
              {['Real-time room availability', 'Guest records & history', 'Booking & reservation control', 'Admin & guest role access'].map((f) => (
                <li key={f} className="auth-feature-item">
                  <span className="auth-feature-dot" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right form panel */}
        <div className="auth-form-side">
          <div className="auth-form-wrap">
            {/* Mobile logo */}
            <div className="auth-mobile-logo">
              <div className="auth-brand-icon auth-brand-icon--sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                </svg>
              </div>
              <span className="auth-mobile-logo-text">Hotel Management</span>
            </div>

            <div className="auth-heading">
              <h1 className="auth-title">
                {authMode === 'login' ? 'Welcome back' : 'Create account'}
              </h1>
              <p className="auth-subtitle">
                {authMode === 'login'
                  ? 'Sign in to access your dashboard'
                  : 'Get started with your free account'}
              </p>
            </div>

            {/* Segmented tab */}
            <div className="auth-tabs">
              {[['login', 'Sign In'], ['signup', 'Sign Up']].map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => { setAuthMode(mode); setAuthError('') }}
                  className={`auth-tab ${authMode === mode ? 'auth-tab--active' : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>

            {authError && (
              <div className="auth-error">
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 shrink-0">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
                </svg>
                {authError}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="auth-form">
              {authMode === 'signup' && (
                <div className="auth-field">
                  <label className="auth-label">Full Name</label>
                  <input type="text" name="fullName" value={authForm.fullName}
                    onChange={handleAuthChange} className="auth-input"
                    placeholder="John Doe" />
                </div>
              )}

              <div className="auth-field">
                <label className="auth-label">Email Address</label>
                <input type="email" name="email" value={authForm.email}
                  onChange={handleAuthChange} className="auth-input"
                  placeholder="name@example.com" />
              </div>

              <div className="auth-field">
                <label className="auth-label">Password</label>
                <input type="password" name="password" value={authForm.password}
                  onChange={handleAuthChange} className="auth-input"
                  placeholder="••••••••" />
              </div>

              <button type="submit" className="auth-submit" disabled={authLoading}>
                {authLoading ? 'Please wait…' : authMode === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <p className="auth-footer">
              Hotel Management System &copy; {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    )
  }

  /* ── Main app ── */
  const tabs = session.role === 'admin' ? adminTabs : userTabs
  const isAdmin = session.role === 'admin'

  return (
    <BookingProvider>
      {/* Shared layout for both admin and user */}
      <div className="min-h-screen bg-slate-50">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 24px' }}>
              <div className="flex h-16 items-center justify-between gap-4">
                {/* Brand */}
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-indigo-600 to-sky-500 shadow-md shadow-indigo-200">
                    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                    </svg>
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-base font-bold text-slate-900 leading-none">Hotel Management</p>
                    <p className="text-xs text-slate-400 mt-0.5">Professional Operations</p>
                  </div>
                </div>

                {/* Right side */}
                <div className="flex items-center gap-3">
                  <div className="hidden md:flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-xs font-medium text-emerald-700">Online</span>
                  </div>

                  {/* Avatar + dropdown */}
                  <div style={{ position: 'relative' }}>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen(o => !o)}
                      style={{
                        width: '36px', height: '36px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                        border: 'none', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '14px', fontWeight: 700, color: '#fff',
                        boxShadow: '0 2px 8px rgba(99,102,241,0.35)',
                      }}
                    >
                      {session.name.charAt(0).toUpperCase()}
                    </button>

                    {dropdownOpen && (
                      <>
                        <div
                          style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                          onClick={() => setDropdownOpen(false)}
                        />
                        <div style={{
                          position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                          zIndex: 50, minWidth: '160px',
                          background: '#fff',
                          borderRadius: '12px',
                          border: '1px solid #e2e8f0',
                          boxShadow: '0 8px 24px rgba(0,0,0,0.10)',
                          overflow: 'hidden',
                        }}>
                          <div style={{ padding: '12px 16px', borderBottom: '1px solid #f1f5f9' }}>
                            <p style={{ fontSize: '13px', fontWeight: 600, color: '#0f172a', margin: 0 }}>
                              {session.name}
                            </p>
                            <p style={{ fontSize: '11px', color: '#94a3b8', margin: '2px 0 0', textTransform: 'capitalize' }}>
                              {session.role}
                            </p>
                          </div>

                          {[
                            { label: 'Profile', icon: (
                              <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: '15px', height: '15px' }}>
                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                              </svg>
                            ), action: () => setDropdownOpen(false) },
                            { label: 'Logout', icon: (
                              <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: '15px', height: '15px' }}>
                                <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd"/>
                              </svg>
                            ), action: () => { setDropdownOpen(false); handleLogout() }, danger: true },
                          ].map(item => (
                            <button
                              key={item.label}
                              type="button"
                              onClick={item.action}
                              style={{
                                width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                                padding: '10px 16px', border: 'none', background: 'transparent',
                                fontSize: '13px', fontWeight: 500, cursor: 'pointer', textAlign: 'left',
                                color: item.danger ? '#ef4444' : '#334155',
                                transition: 'background 0.15s',
                              }}
                              onMouseEnter={e => e.currentTarget.style.background = item.danger ? '#fef2f2' : '#f8fafc'}
                              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                            >
                              {item.icon}
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Nav tabs */}
          <nav className="bg-white border-b border-slate-200">
            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 24px' }}>
              <div className="flex gap-1 overflow-x-auto py-2 scrollbar-none">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap transition-all ${
                        isActive
                          ? 'bg-linear-to-r from-indigo-600 to-sky-500 text-white shadow-md shadow-indigo-200'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      {tab.icon}
                      {tab.name}
                    </button>
                  )
                })}
              </div>
            </div>
          </nav>

          {/* Content */}
          <main className="bg-slate-50" style={{ minHeight: 'calc(100vh - 112px)' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '32px 24px' }} className="animate-fadeIn">
              {isAdmin ? renderAdminContent() : renderContent()}
            </div>
          </main>
        </div>
    </BookingProvider>
  )
}

export default App