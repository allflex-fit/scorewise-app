import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StatusBar from '../components/StatusBar'
import './Login.css'

const DUMMY = {
  phone: '(555) 867-5309',
  firstName: 'Sarah',
  lastName: 'Joe',
  email: 'sarah.joe@demo.com',
}

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState(DUMMY)
  const [biometric, setBiometric] = useState(false)
  const [keepLogged, setKeepLogged] = useState(true)

  function handleLogin(e) {
    e.preventDefault()
    navigate('/home')
  }

  return (
    <div className="login-screen screen">
      <StatusBar />

      <div className="login-header">
        <div className="login-logo">
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <rect width="44" height="44" rx="14" fill="#EEF1FF"/>
            <path d="M22 8L28 14H22L16 8H22Z" fill="#4F6EF7"/>
            <path d="M16 8L22 14V36L16 30V8Z" fill="#7C3AED" opacity="0.8"/>
            <path d="M22 14H28V36H22V14Z" fill="#4F6EF7"/>
          </svg>
          <div>
            <h1 className="logo-name">Demo</h1>
            <p className="logo-tag">Your Financial Ally</p>
          </div>
        </div>
      </div>

      <form className="login-form" onSubmit={handleLogin}>
        <div className="input-group">
          <label className="input-label">Phone Number</label>
          <div className="phone-input-wrap">
            <span className="country-code">🇺🇸 +1</span>
            <input
              className="input-field phone-input"
              placeholder="Enter your phone number"
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12 }}>
          <div className="input-group" style={{ flex: 1 }}>
            <label className="input-label">First Name</label>
            <input
              className="input-field"
              placeholder="First name"
              value={form.firstName}
              onChange={e => setForm({ ...form, firstName: e.target.value })}
            />
          </div>
          <div className="input-group" style={{ flex: 1 }}>
            <label className="input-label">Last Name</label>
            <input
              className="input-field"
              placeholder="Last name"
              value={form.lastName}
              onChange={e => setForm({ ...form, lastName: e.target.value })}
            />
          </div>
        </div>

        <div className="input-group">
          <label className="input-label">Email Address</label>
          <input
            className="input-field"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <button
          type="button"
          className={`biometric-btn ${biometric ? 'active' : ''}`}
          onClick={() => setBiometric(!biometric)}
        >
          <span className="biometric-icon">{biometric ? '🔓' : '👁️'}</span>
          <span>Use Biometric Login</span>
          <span className="biometric-check">{biometric ? '✓' : ''}</span>
        </button>

        <button type="submit" className="btn-primary" style={{ marginTop: 20 }}>
          Log In
        </button>

        <div className="keep-logged">
          <span>Keep me logged in</span>
          <button
            type="button"
            className={`toggle ${keepLogged ? 'on' : ''}`}
            onClick={() => setKeepLogged(!keepLogged)}
          >
            <span className="toggle-thumb" />
          </button>
        </div>

        <p className="signup-link">
          Don't have an account?{' '}
          <span onClick={() => navigate('/login')}>Sign Up</span>
        </p>
      </form>
    </div>
  )
}
