import { useNavigate } from 'react-router-dom'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts'
import StatusBar from '../components/StatusBar'
import BottomNav from '../components/BottomNav'
import CreditGauge from '../components/CreditGauge'
import './Home.css'

const historyData = [
  { month: 'Jan', score: 665 },
  { month: 'Feb', score: 672 },
  { month: 'Mar', score: 680 },
  { month: 'Apr', score: 690 },
  { month: 'May', score: 698 },
  { month: 'Jun', score: 704 },
]

const actions = [
  { icon: '💸', label: 'Pay\nMoney',    color: '#EEF1FF', ico: '#4F6EF7' },
  { icon: '📋', label: 'Loan\nRequest', color: '#FFF7ED', ico: '#F97316' },
  { icon: '💬', label: 'Chat\nSupport', color: '#F0FDF4', ico: '#22C55E' },
  { icon: '📊', label: 'Finance\nHub',  color: '#FDF4FF', ico: '#A855F7' },
]

const tips = [
  { icon: '✅', text: 'Pay all bills on time — accounts for 35% of your score.' },
  { icon: '📉', text: 'Keep credit utilization below 30% for a healthy score.' },
  { icon: '🔍', text: 'Avoid opening too many new accounts at once.' },
]

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#4F6EF7', color: 'white', padding: '6px 12px',
      borderRadius: 10, fontSize: 12, fontWeight: 600, boxShadow: '0 4px 12px rgba(79,110,247,0.3)'
    }}>
      {label}: {payload[0].value}
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="home-screen screen">
      <div className="home-header">
        <StatusBar />
        <div className="home-greeting">
          <div>
            <p className="greeting-sub">Good morning 👋</p>
            <h2 className="greeting-name">Hi, Sarah</h2>
            <p className="greeting-status">Your credit is in excellent shape!</p>
          </div>
          <button className="notif-btn" onClick={() => navigate('/messages')}>
            <span>🔔</span>
            <span className="notif-badge" />
          </button>
        </div>
      </div>

      <div className="home-body">
        {/* Score Card */}
        <div className="score-card card">
          <CreditGauge score={704} change="+6pts" />
        </div>

        {/* Quick Actions */}
        <div className="section-title">Quick Actions</div>
        <div className="actions-grid">
          {actions.map((a, i) => (
            <button key={i} className="action-btn" style={{ background: a.color }}>
              <span className="action-icon" style={{ color: a.ico }}>{a.icon}</span>
              <span className="action-label">{a.label}</span>
            </button>
          ))}
        </div>

        {/* Credit History Chart */}
        <div className="section-title" style={{ marginTop: 4 }}>
          Credit Score History
          <span className="section-badge">6 months</span>
        </div>
        <div className="card chart-card">
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={historyData} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F6EF7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4F6EF7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis domain={[640, 720]} tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="score"
                stroke="#4F6EF7"
                strokeWidth={2.5}
                fill="url(#scoreGrad)"
                dot={{ fill: '#4F6EF7', r: 4, strokeWidth: 2, stroke: 'white' }}
                activeDot={{ r: 6, fill: '#4F6EF7', stroke: 'white', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Tips */}
        <div className="section-title" style={{ marginTop: 4 }}>
          Improvement Tips
        </div>
        {tips.map((t, i) => (
          <div key={i} className="tip-card card">
            <span className="tip-icon">{t.icon}</span>
            <p className="tip-text">{t.text}</p>
          </div>
        ))}

        <div style={{ height: 80 }} />
      </div>

      <BottomNav />
    </div>
  )
}
