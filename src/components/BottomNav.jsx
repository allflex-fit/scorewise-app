import { useNavigate, useLocation } from 'react-router-dom'

const tabs = [
  { path: '/home',     icon: '⊞',  label: 'Home' },
  { path: '/messages', icon: '💬', label: 'Message' },
  { path: '/history',  icon: '📊', label: 'History' },
  { path: '/cards',    icon: '💳', label: 'Cards' },
  { path: '/profile',  icon: '👤', label: 'Profile' },
]

export default function BottomNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <div className="bottom-nav">
      {tabs.map(tab => (
        <button
          key={tab.path}
          className={`nav-item ${pathname === tab.path ? 'active' : ''}`}
          onClick={() => navigate(tab.path)}
        >
          <span className="nav-icon">{tab.icon}</span>
          <span className="nav-label">{tab.label}</span>
        </button>
      ))}
    </div>
  )
}
