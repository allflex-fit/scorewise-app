import { useNavigate } from 'react-router-dom'
import StatusBar from '../components/StatusBar'
import './Onboarding.css'

export default function Onboarding() {
  const navigate = useNavigate()

  return (
    <div className="onboarding-screen screen">
      <StatusBar dark />

      <div className="onboarding-blob" />

      <div className="onboarding-illustration">
        <svg width="240" height="240" viewBox="0 0 240 240" fill="none">
          {/* Background circle */}
          <circle cx="120" cy="120" r="110" fill="rgba(255,255,255,0.1)" />
          <circle cx="120" cy="120" r="80" fill="rgba(255,255,255,0.15)" />

          {/* Score card */}
          <rect x="55" y="70" width="130" height="90" rx="16" fill="white" opacity="0.95"/>
          <text x="120" y="100" textAnchor="middle" fontSize="11" fill="#94A3B8" fontFamily="Inter" fontWeight="600">CREDIT SCORE</text>
          <text x="120" y="128" textAnchor="middle" fontSize="34" fill="#4F6EF7" fontFamily="Inter" fontWeight="800">742</text>
          <text x="120" y="148" textAnchor="middle" fontSize="11" fill="#22C55E" fontFamily="Inter" fontWeight="700">▲ Excellent</text>

          {/* Floating badges */}
          <rect x="10" y="50" width="60" height="28" rx="14" fill="#22C55E"/>
          <text x="40" y="69" textAnchor="middle" fontSize="10" fill="white" fontFamily="Inter" fontWeight="700">+12 pts</text>

          <rect x="168" y="140" width="62" height="28" rx="14" fill="#4F6EF7"/>
          <text x="199" y="159" textAnchor="middle" fontSize="10" fill="white" fontFamily="Inter" fontWeight="700">On Track</text>

          {/* Sparkle stars */}
          <text x="25" y="115" fontSize="18">✦</text>
          <text x="200" y="85" fontSize="14">✦</text>
          <text x="185" y="190" fontSize="10">✦</text>

          {/* Chart bars at bottom */}
          <rect x="68" y="185" width="12" height="25" rx="4" fill="rgba(255,255,255,0.5)"/>
          <rect x="86" y="175" width="12" height="35" rx="4" fill="rgba(255,255,255,0.7)"/>
          <rect x="104" y="168" width="12" height="42" rx="4" fill="white"/>
          <rect x="122" y="172" width="12" height="38" rx="4" fill="rgba(255,255,255,0.7)"/>
          <rect x="140" y="165" width="12" height="45" rx="4" fill="white"/>
          <rect x="158" y="178" width="12" height="32" rx="4" fill="rgba(255,255,255,0.5)"/>
        </svg>
      </div>

      <div className="onboarding-content">
        <div className="onboarding-dots">
          <span className="dot active" />
          <span className="dot" />
          <span className="dot" />
        </div>

        <h1 className="onboarding-title">Demo — Know Your Score</h1>
        <p className="onboarding-subtitle">
          Track, understand, and improve your credit health with real-time insights and personalized tips.
        </p>

        <button className="btn-primary onboarding-btn" onClick={() => navigate('/login')}>
          Get Started →
        </button>

        <p className="onboarding-skip" onClick={() => navigate('/login')}>
          Already have an account? <span>Sign In</span>
        </p>
      </div>
    </div>
  )
}
