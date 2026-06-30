import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StatusBar from '../components/StatusBar'
import BottomNav from '../components/BottomNav'
import './Messages.css'

const threads = [
  {
    id: 1,
    name: 'Premium Credit Solutions',
    avatar: '💎',
    color: '#EEF1FF',
    message: 'Payment confirmed! Your receipt will arrive in your email shortly.',
    time: '2hr ago',
    date: 'Today',
    status: 'read',
    dot: '#22C55E',
  },
  {
    id: 2,
    name: 'Standard Payment Services',
    avatar: '🏦',
    color: '#FFF7ED',
    message: "We got your request. It's under review and you'll be notified once approved.",
    time: '2day ago',
    date: 'Today',
    status: 'pending',
    dot: '#F97316',
  },
  {
    id: 3,
    name: 'Basic Financial Support',
    avatar: '📋',
    color: '#F8FAFC',
    message: 'Payment recorded successfully. A confirmation email and SMS are on the way.',
    time: '2day ago',
    date: 'Today',
    status: 'delivered',
    dot: '#94A3B8',
  },
  {
    id: 4,
    name: 'Nova Finance Group',
    avatar: '🚀',
    color: '#F0FDF4',
    message: "Your payment went through! We've sent a full breakdown to your registered email.",
    time: '3day ago',
    date: '12/10/24',
    status: 'read',
    dot: '#22C55E',
  },
  {
    id: 5,
    name: 'Credit Boost Program',
    avatar: '⭐',
    color: '#FDF4FF',
    message: 'You qualify for our credit builder plan! Tap to see details.',
    time: '5day ago',
    date: '12/10/24',
    status: 'unread',
    dot: '#4F6EF7',
  },
]

export default function Messages() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const grouped = threads.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.message.toLowerCase().includes(search.toLowerCase())
  )

  let lastDate = ''

  return (
    <div className="messages-screen screen">
      <div className="messages-header">
        <StatusBar />
        <div className="messages-title-row">
          <button className="back-btn" onClick={() => navigate('/home')}>‹</button>
          <h2 className="messages-title">Messages</h2>
          <button className="compose-btn">✏️</button>
        </div>
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            placeholder="Search your messages"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="messages-list">
        {grouped.map(thread => {
          const showDate = thread.date !== lastDate
          lastDate = thread.date
          return (
            <div key={thread.id}>
              {showDate && (
                <div className="date-divider">
                  <span>{thread.date}</span>
                  <span className="date-line" />
                </div>
              )}
              <div className="message-item">
                <div className="msg-avatar" style={{ background: thread.color }}>
                  <span>{thread.avatar}</span>
                </div>
                <div className="msg-body">
                  <div className="msg-top">
                    <span className="msg-name">{thread.name}</span>
                    <span className="msg-time">{thread.time}</span>
                  </div>
                  <p className="msg-preview">{thread.message}</p>
                </div>
                <span className="msg-dot" style={{ background: thread.dot }} />
              </div>
            </div>
          )
        })}

        <div className="new-chat-wrap">
          <button className="btn-primary new-chat-btn">Start a new chat</button>
        </div>

        <div style={{ height: 80 }} />
      </div>

      <BottomNav />
    </div>
  )
}
