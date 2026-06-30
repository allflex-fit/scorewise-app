import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StatusBar from '../components/StatusBar'
import BottomNav from '../components/BottomNav'
import './Profile.css'

export default function Profile() {
  const navigate = useNavigate()
  const [faceId, setFaceId] = useState(false)
  const [fingerprint, setFingerprint] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState(true)

  return (
    <div className="profile-screen screen">
      <div className="profile-header">
        <StatusBar />
        <div className="profile-nav">
          <button className="back-btn" onClick={() => navigate('/home')}>‹</button>
          <h2 className="profile-title">Profile</h2>
          <button className="edit-btn">✏️</button>
        </div>
      </div>

      <div className="profile-body">
        {/* Avatar */}
        <div className="avatar-section">
          <div className="avatar-ring">
            <div className="avatar">
              <span className="avatar-emoji">👩‍💼</span>
            </div>
            <div className="avatar-badge">📷</div>
          </div>
          <h3 className="avatar-name">Sarah Joe</h3>
          <span className="avatar-tag">Premium Member ⭐</span>
        </div>

        {/* Personal Info */}
        <div className="section-card">
          <h4 className="section-label">Personal Info</h4>
          <InfoRow icon="✉️" label="Email" value="sarah.joe@example.com" />
          <InfoRow icon="📱" label="Phone" value="(988) 800-8888" />
          <InfoRow icon="🎂" label="Date of Birth" value="Jan 15, 1992" />
          <InfoRow icon="📍" label="Location" value="New York, USA" />
        </div>

        {/* Security */}
        <div className="section-card">
          <h4 className="section-label">Security</h4>
          <ToggleRow
            icon="😊" label="Face ID" desc="Use Face ID to unlock the app"
            value={faceId} onChange={setFaceId}
          />
          <ToggleRow
            icon="👆" label="Fingerprint" desc="Use fingerprint to unlock the app"
            value={fingerprint} onChange={setFingerprint}
          />
        </div>

        {/* Preferences */}
        <div className="section-card">
          <h4 className="section-label">Preferences</h4>
          <ToggleRow
            icon="🌙" label="Dark Mode" desc="Switch to dark theme"
            value={darkMode} onChange={setDarkMode}
          />
          <ToggleRow
            icon="🔔" label="Notifications" desc="Get alerts and reminders"
            value={notifications} onChange={setNotifications}
          />
        </div>

        {/* Credit Summary */}
        <div className="section-card credit-summary">
          <h4 className="section-label">Credit Summary</h4>
          <div className="credit-stats">
            <div className="credit-stat">
              <span className="stat-value" style={{ color: '#4F6EF7' }}>704</span>
              <span className="stat-label">Current Score</span>
            </div>
            <div className="stat-divider" />
            <div className="credit-stat">
              <span className="stat-value" style={{ color: '#22C55E' }}>+6</span>
              <span className="stat-label">This Month</span>
            </div>
            <div className="stat-divider" />
            <div className="credit-stat">
              <span className="stat-value" style={{ color: '#F97316' }}>8</span>
              <span className="stat-label">Accounts</span>
            </div>
          </div>
        </div>

        {/* Sign Out */}
        <button className="signout-btn" onClick={() => navigate('/')}>
          Sign Out
        </button>

        <div style={{ height: 80 }} />
      </div>

      <BottomNav />
    </div>
  )
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="info-row">
      <span className="info-icon">{icon}</span>
      <div className="info-content">
        <span className="info-label">{label}</span>
        <span className="info-value">{value}</span>
      </div>
      <span className="info-arrow">›</span>
    </div>
  )
}

function ToggleRow({ icon, label, desc, value, onChange }) {
  return (
    <div className="toggle-row">
      <span className="info-icon">{icon}</span>
      <div className="info-content">
        <span className="info-label">{label}</span>
        <span className="info-desc">{desc}</span>
      </div>
      <button
        className={`toggle ${value ? 'on' : ''}`}
        onClick={() => onChange(!value)}
      >
        <span className="toggle-thumb" />
      </button>
    </div>
  )
}
