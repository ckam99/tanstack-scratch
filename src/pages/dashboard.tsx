import React, { useState } from 'react';

// Icon components (simplified versions)
const BarChart3Icon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>;
const MapPinIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
const CalendarIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
const MessageIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
const TrendingIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>;
const CarIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 17h-2v-6l2-5h10l2 5v6h-2m-10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>;
const FileIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>;
const HelpIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>;
const SettingsIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v6m0 6v6m5.2-13.2L14 8m-4 4L7.8 14.2m13.2-2.4l-6 0m-6 0l-6 0m13.2 5.2L14 16m-4-4L7.8 9.8"/></svg>;
const LogoutIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>;
const SearchIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>;
const BellIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>;
const ClockIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const StarIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
const ExternalIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>;
const PlusIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const MinusIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/></svg>;

const Dashboard = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', Icon: BarChart3Icon },
    { id: 'trips', label: 'Trips', Icon: MapPinIcon },
    { id: 'schedule', label: 'Schedule', Icon: CalendarIcon },
    { id: 'messages', label: 'Messages', Icon: MessageIcon, badge: 2 },
    { id: 'analytics', label: 'Analytics', Icon: TrendingIcon },
    { id: 'vehicles', label: 'Vehicles', Icon: CarIcon },
    { id: 'report', label: 'Report', Icon: FileIcon },
    { id: 'support', label: 'Support', Icon: HelpIcon },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #1e3a8a 100%)', padding: '1.5rem' }}>
      <div style={{ maxWidth: '1600px', margin: '0 auto', display: 'flex', gap: '1.5rem', height: 'calc(100vh - 3rem)' }}>
        {/* Sidebar */}
        <div style={{ width: '288px', background: 'white', borderRadius: '1.5rem', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <div style={{ marginBottom: '2rem' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827' }}>
              GL<span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '1.5rem', height: '1.5rem', background: '#3b82f6', color: 'white', borderRadius: '50%', fontSize: '0.875rem' }}>🌍</span>BALRIDE
            </h1>
          </div>

          <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {menuItems.map((item) => {
              const Icon = item.Icon;
              const isActive = activeMenu === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveMenu(item.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1rem',
                    borderRadius: '0.75rem',
                    border: 'none',
                    cursor: 'pointer',
                    background: isActive ? '#3b82f6' : 'transparent',
                    color: isActive ? 'white' : '#374151',
                    fontWeight: '500',
                    fontSize: '0.875rem',
                    transition: 'all 0.15s',
                    boxShadow: isActive ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none'
                  }}
                  onMouseEnter={(e) => !isActive && (e.currentTarget.style.background = '#f3f4f6')}
                  onMouseLeave={(e) => !isActive && (e.currentTarget.style.background = 'transparent')}
                >
                  <Icon />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span style={{ marginLeft: 'auto', background: '#3b82f6', color: 'white', fontSize: '0.75rem', fontWeight: 'bold', borderRadius: '9999px', width: '1.5rem', height: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '0.75rem', border: 'none', cursor: 'pointer', background: 'transparent', color: '#374151', fontWeight: '500', fontSize: '0.875rem' }}>
              <SettingsIcon />
              <span>Settings</span>
            </button>
            <button style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '0.75rem', border: 'none', cursor: 'pointer', background: 'transparent', color: '#374151', fontWeight: '500', fontSize: '0.875rem' }}>
              <LogoutIcon />
              <span>Log out</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {/* Header */}
          <div style={{ background: 'white', borderRadius: '1rem', padding: '1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
            <div style={{ flex: 1, maxWidth: '600px' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }}>
                  <SearchIcon />
                </div>
                <input
                  type="text"
                  placeholder="Search anything here..."
                  style={{ width: '100%', paddingLeft: '2.5rem', paddingRight: '1rem', paddingTop: '0.5rem', paddingBottom: '0.5rem', background: '#f9fafb', borderRadius: '0.5rem', border: 'none', outline: 'none' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button style={{ padding: '0.5rem', background: 'transparent', border: 'none', cursor: 'pointer', borderRadius: '0.5rem', position: 'relative' }}>
                <BellIcon />
                <span style={{ position: 'absolute', top: '0.25rem', right: '0.25rem', width: '0.5rem', height: '0.5rem', background: '#ef4444', borderRadius: '50%' }}></span>
              </button>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '2.5rem', height: '2.5rem', background: 'linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '600', fontSize: '0.875rem' }}>
                  PG
                </div>
                <div>
                  <p style={{ fontWeight: '600', color: '#111827', fontSize: '0.875rem', margin: 0 }}>Peter Gross</p>
                  <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: 0 }}>Driver</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '1.5rem' }}>
            {/* Total Trips */}
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Total trips</span>
                <span style={{ background: '#d1fae5', color: '#065f46', fontSize: '0.75rem', fontWeight: '600', padding: '0.25rem 0.5rem', borderRadius: '9999px' }}>+23% this month</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#111827' }}>84</span>
                <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>t</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.25rem', height: '4rem' }}>
                {[40, 30, 55, 45, 60, 80].map((height, idx) => (
                  <div key={idx} style={{ flex: 1, background: '#3b82f6', borderTopLeftRadius: '0.25rem', borderTopRightRadius: '0.25rem', opacity: 0.7, height: `${height}%` }}></div>
                ))}
              </div>
            </div>

            {/* Distance Driven */}
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
              <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Distance driven</span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', margin: '1rem 0' }}>
                <span style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#111827' }}>1628</span>
                <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>km</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.25rem', height: '4rem' }}>
                {[50, 60, 45, 70, 55, 85, 95, 70, 60, 75].map((height, idx) => (
                  <div key={idx} style={{ flex: 1, background: '#3b82f6', borderTopLeftRadius: '0.25rem', borderTopRightRadius: '0.25rem', opacity: 0.7, height: `${height}%` }}></div>
                ))}
              </div>
            </div>

            {/* Driving Hours */}
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6b7280', fontSize: '0.875rem', marginBottom: '1rem' }}>
                <ClockIcon />
                <span>Driving hours</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#111827' }}>16</span>
                    <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>hr</span>
                    <span style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#111827' }}>12</span>
                    <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>m</span>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <div style={{ width: '0.5rem', height: '0.5rem', background: '#86efac', borderRadius: '50%' }}></div>
                      <span style={{ color: '#6b7280' }}>Day time</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <div style={{ width: '0.5rem', height: '0.5rem', background: '#3b82f6', borderRadius: '50%' }}></div>
                      <span style={{ color: '#6b7280' }}>Night time</span>
                    </div>
                  </div>
                </div>
                <svg width="96" height="96" viewBox="0 0 96 96" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx="48" cy="48" r="40" fill="none" stroke="#3b82f6" strokeWidth="12" strokeDasharray="155 100" />
                  <circle cx="48" cy="48" r="40" fill="none" stroke="#86efac" strokeWidth="12" strokeDasharray="96 159" strokeDashoffset="-155" />
                </svg>
              </div>
            </div>
          </div>

          {/* Middle Row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '1.5rem' }}>
            {/* Calendar */}
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontWeight: '600', color: '#111827', margin: 0 }}>Calendar</h3>
                <ExternalIcon />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem', fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.5rem' }}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                  <div key={day} style={{ textAlign: 'center' }}>{day}</div>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem' }}>
                {[...Array(21)].map((_, idx) => {
                  const colors = ['#93c5fd', '#86efac', '#e5e7eb', '#e5e7eb', '#e5e7eb', '#3b82f6', '#e5e7eb', '#3b82f6', '#e5e7eb', '#e5e7eb', '#93c5fd', '#e5e7eb', '#3b82f6', '#e5e7eb', '#e5e7eb', '#e5e7eb', '#86efac', '#e5e7eb', '#e5e7eb', '#e5e7eb', '#3b82f6'];
                  return <div key={idx} style={{ aspectRatio: '1', background: colors[idx], borderRadius: '0.5rem', cursor: 'pointer' }}></div>;
                })}
              </div>
            </div>

            {/* Current Trip */}
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontWeight: '600', color: '#111827', margin: 0 }}>Current trip</h3>
                <ExternalIcon />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: '0.75rem', height: '0.75rem', background: '#3b82f6', borderRadius: '50%' }}></div>
                  <div style={{ width: '0.125rem', height: '2rem', background: '#d1d5db' }}></div>
                  <div style={{ width: '0.75rem', height: '0.75rem', background: '#9ca3af', borderRadius: '50%' }}></div>
                  <div style={{ width: '0.125rem', height: '2rem', background: '#d1d5db' }}></div>
                  <div style={{ width: '0.75rem', height: '0.75rem', background: '#111827', borderRadius: '50%' }}></div>
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: '0 0 0.25rem 0' }}>Departure</p>
                    <p style={{ fontWeight: '600', color: '#111827', margin: '0 0 0.25rem 0', fontSize: '0.875rem' }}>Poznan, Bus Station</p>
                    <p style={{ fontSize: '0.75rem', color: '#9ca3af', margin: 0 }}>12:45 AM</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: '0 0 0.25rem 0' }}>Stop</p>
                    <p style={{ fontWeight: '600', color: '#111827', margin: '0 0 0.25rem 0', fontSize: '0.875rem' }}>Berlin Airport BER, T 1/2</p>
                    <p style={{ fontSize: '0.75rem', color: '#9ca3af', margin: 0 }}>4:05 AM</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: '0 0 0.25rem 0' }}>Arrival</p>
                    <p style={{ fontWeight: '600', color: '#111827', margin: '0 0 0.25rem 0', fontSize: '0.875rem' }}>Berlin Südkreuz</p>
                    <p style={{ fontSize: '0.75rem', color: '#9ca3af', margin: 0 }}>4:30 AM</p>
                  </div>
                </div>
              </div>
              <div style={{ background: '#eff6ff', borderRadius: '0.75rem', padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1d4ed8', marginTop: '1rem' }}>
                <ClockIcon />
                <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>Duration: 3 hours 45 min</span>
              </div>
            </div>

            {/* Map */}
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
              <h3 style={{ fontWeight: '600', color: '#111827', marginBottom: '1rem' }}>Map</h3>
              <div style={{ position: 'relative', background: '#f3f4f6', borderRadius: '0.75rem', height: '16rem', overflow: 'hidden' }}>
                <svg viewBox="0 0 400 250" style={{ width: '100%', height: '100%' }}>
                  <defs>
                    <pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse">
                      <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e5e7eb" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="400" height="250" fill="url(#grid)" />
                  <path d="M 50 125 Q 100 100, 150 110 T 250 125 Q 300 135, 350 120" stroke="#3b82f6" strokeWidth="3" fill="none" strokeLinecap="round" />
                  <circle cx="350" cy="120" r="6" fill="#3b82f6" />
                  <text x="360" y="115" fontSize="12" fontWeight="bold" fill="#1f2937">POZ</text>
                  <circle cx="50" cy="125" r="6" fill="#3b82f6" />
                  <text x="20" y="120" fontSize="12" fontWeight="bold" fill="#1f2937">BER</text>
                </svg>
                <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <button style={{ background: 'white', borderRadius: '0.5rem', padding: '0.5rem', border: 'none', cursor: 'pointer', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                    <PlusIcon />
                  </button>
                  <button style={{ background: 'white', borderRadius: '0.5rem', padding: '0.5rem', border: 'none', cursor: 'pointer', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                    <MinusIcon />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
            {/* Schedule Table */}
            <div style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontWeight: '600', color: '#111827', margin: 0 }}>Schedule of trips</h3>
                <ExternalIcon />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { origin: 'Poznan', dest: 'Berlin', duration: '3 hr 45 m', date: '04/15/2025', time: '8:51 AM', status: 'Completed', statusColor: '#d1fae5', statusText: '#065f46', dotColor: '#10b981' },
                  { origin: 'Poznan', dest: 'Berlin', duration: '3 hr 45 m', date: '04/15/2025', time: '8:51 AM', status: 'En route', statusColor: '#dbeafe', statusText: '#1e40af', dotColor: '#3b82f6' },
                  { origin: 'Poznan', dest: 'Berlin', duration: '3 hr 45 m', date: '04/15/2025', time: '8:51 AM', status: 'Planned', statusColor: '#fed7aa', statusText: '#c2410c', dotColor: '#f97316' },
                  { origin: 'Poznan', dest: 'Berlin', duration: '3 hr 45 m', date: '04/15/2025', time: '8:51 AM', status: 'Cancelled', statusColor: '#f3f4f6', statusText: '#374151', dotColor: '#6b7280' }
                ].map((trip, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.875rem' }}>
                    <div style={{ fontWeight: '500', color: '#111827', width: '5rem' }}>{trip.origin}</div>
                    <div style={{ color: '#3b82f6', fontSize: '0.75rem', background: '#eff6ff', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }}>{trip.duration}</div>
                    <div style={{ fontWeight: '500', color: '#111827', width: '5rem' }}>{trip.dest}</div>
                    <div style={{ color: '#6b7280', flex: 1 }}>{trip.date}</div>
                    <div style={{ color: '#6b7280', width: '5rem' }}>{trip.time}</div>
                    <div style={{ background: trip.statusColor, color: trip.statusText, padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <div style={{ width: '0.375rem', height: '0.375rem', background: trip.dotColor, borderRadius: '50%' }}></div>
                      {trip.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Rating */}
              <div style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{ fontWeight: '600', color: '#111827', margin: 0 }}>Rating</h3>
                  <ExternalIcon />
                </div>
                <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: '0 0 0.5rem 0' }}>Based on 68 reviews</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#111827' }}>4.8</span>
                  <StarIcon />
                </div>
              </div>

              {/* Vehicle */}
              <div style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{ fontWeight: '600', color: '#111827', margin: 0 }}>Current vehicle</h3>
                  <ExternalIcon />
                </div>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.75rem' }}>
                    <div>
                      <p style={{ color: '#6b7280', margin: '0 0 0.25rem 0' }}>Fuel Type: Diesel</p>
                      <p style={{ fontWeight: '600', color: '#111827', margin: 0 }}>8 km/liter</p>
                    </div>
                    <div>
                      <p style={{ color: '#6b7280', margin: '0 0 0.25rem 0' }}>Length</p>
                      <p style={{ fontWeight: '600', color: '#111827', margin: 0 }}>12.5 meters</p>
                    </div>
                    <div>
                      <p style={{ color: '#6b7280', margin: '0 0 0.25rem 0' }}>License Plate</p>
                      <p style={{ fontWeight: '600', color: '#111827', margin: 0 }}>WA-12345-AB</p>
                    </div>
                  </div>
                  <svg width="120" height="80" viewBox="0 0 200 120">
                    <rect x="20" y="30" width="160" height="70" rx="8" fill="#f3f4f6" />
                    <rect x="30" y="40" width="140" height="40" rx="4" fill="#e5e7eb" />
                    <rect x="20" y="85" width="160" height="15" rx="4" fill="#1f2937" />
                    <circle cx="50" cy="105" r="8" fill="#374151" />
                    <circle cx="150" cy="105" r="8" fill="#374151" />
                    <rect x="35" y="45" width="30" height="25" rx="2" fill="#93c5fd" />
                    <rect x="70" y="45" width="30" height="25" rx="2" fill="#93c5fd" />
                    <rect x="105" y="45" width="30" height="25" rx="2" fill="#93c5fd" />
                    <rect x="140" y="45" width="25" height="25" rx="2" fill="#93c5fd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;