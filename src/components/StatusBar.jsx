export default function StatusBar({ dark = false }) {
  const color = dark ? 'white' : '#1E293B'
  return (
    <div className="status-bar" style={{ color }}>
      <span>9:41</span>
      <div className="status-icons">
        <svg width="16" height="12" viewBox="0 0 16 12" fill={color}>
          <rect x="0" y="3" width="3" height="9" rx="1" opacity="0.4"/>
          <rect x="4" y="2" width="3" height="10" rx="1" opacity="0.6"/>
          <rect x="8" y="0" width="3" height="12" rx="1"/>
          <rect x="12" y="0" width="3" height="12" rx="1"/>
        </svg>
        <svg width="15" height="12" viewBox="0 0 15 12" fill={color}>
          <path d="M7.5 3C9.8 3 11.8 4 13.2 5.6L14.5 4.2C12.7 2.2 10.2 1 7.5 1S2.3 2.2 0.5 4.2L1.8 5.6C3.2 4 5.2 3 7.5 3Z" opacity="0.4"/>
          <path d="M7.5 5.5C9 5.5 10.4 6.1 11.4 7.1L12.7 5.7C11.3 4.3 9.5 3.5 7.5 3.5S3.7 4.3 2.3 5.7L3.6 7.1C4.6 6.1 6 5.5 7.5 5.5Z" opacity="0.7"/>
          <circle cx="7.5" cy="10" r="1.5"/>
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke={color} strokeOpacity="0.35"/>
          <rect x="2" y="2" width="17" height="8" rx="2" fill={color}/>
          <path d="M23 4.5V7.5C23.8 7.2 24.5 6.4 24.5 6S23.8 4.8 23 4.5Z" fill={color} fillOpacity="0.4"/>
        </svg>
      </div>
    </div>
  )
}
