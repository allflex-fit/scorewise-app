import { useEffect, useState } from 'react'

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function arcPath(cx, cy, r, startAngle, endAngle) {
  const s = polarToCartesian(cx, cy, r, startAngle)
  const e = polarToCartesian(cx, cy, r, endAngle)
  const large = endAngle - startAngle > 180 ? 1 : 0
  return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`
}

const SEGMENTS = [
  { label: 'Poor',      color: '#EF4444', from: -150, to: -90 },
  { label: 'Fair',      color: '#F97316', from: -90,  to: -30 },
  { label: 'Good',      color: '#EAB308', from: -30,  to:  30 },
  { label: 'Very Good', color: '#84CC16', from:  30,  to:  90 },
  { label: 'Excellent', color: '#22C55E', from:  90,  to: 150 },
]

function scoreToAngle(score) {
  const min = 300, max = 850
  const ratio = (Math.min(Math.max(score, min), max) - min) / (max - min)
  return -150 + ratio * 300
}

function scoreLabel(score) {
  if (score < 580) return { label: 'Poor',      color: '#EF4444' }
  if (score < 670) return { label: 'Fair',      color: '#F97316' }
  if (score < 740) return { label: 'Good',      color: '#EAB308' }
  if (score < 800) return { label: 'Very Good', color: '#84CC16' }
  return               { label: 'Excellent',   color: '#22C55E' }
}

export default function CreditGauge({ score = 704, change = '+6pts' }) {
  const [animated, setAnimated] = useState(300)
  const { label, color } = scoreLabel(score)
  const angle = scoreToAngle(animated)
  const cx = 110, cy = 110, r = 85, stroke = 14
  const needle = polarToCartesian(cx, cy, r - 4, angle)

  useEffect(() => {
    let frame
    const start = Date.now()
    const duration = 1200
    const from = 300
    const to = score
    function tick() {
      const t = Math.min((Date.now() - start) / duration, 1)
      const ease = 1 - Math.pow(1 - t, 3)
      setAnimated(Math.round(from + (to - from) * ease))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [score])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg width={220} height={140} viewBox="0 0 220 140">
        {/* Track segments */}
        {SEGMENTS.map((seg, i) => (
          <path
            key={i}
            d={arcPath(cx, cy, r, seg.from + 270, seg.to + 270)}
            fill="none"
            stroke={seg.color}
            strokeWidth={stroke}
            strokeLinecap={i === 0 ? 'round' : i === SEGMENTS.length - 1 ? 'round' : 'butt'}
            opacity={0.25}
          />
        ))}
        {/* Active arc */}
        <path
          d={arcPath(cx, cy, r, -150 + 270, angle + 270)}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
        />
        {/* Needle dot */}
        <circle cx={needle.x} cy={needle.y} r={6} fill={color} />
        <circle cx={needle.x} cy={needle.y} r={3} fill="white" />
        {/* Center score */}
        <text x={cx} y={cy + 10} textAnchor="middle" fontSize="36" fontWeight="800" fill="#1E293B" fontFamily="Inter">
          {animated}
        </text>
        <text x={cx} y={cy + 30} textAnchor="middle" fontSize="12" fontWeight="600" fill={color} fontFamily="Inter">
          {label}
        </text>
        {/* Range labels */}
        <text x={20} y={130} fontSize="10" fill="#94A3B8" fontFamily="Inter">300</text>
        <text x={185} y={130} fontSize="10" fill="#94A3B8" fontFamily="Inter">850</text>
      </svg>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: -8 }}>
        <span style={{ fontSize: 12, color: '#94A3B8' }}>📅 updated today</span>
        <span style={{
          fontSize: 12, fontWeight: 700,
          color: change.startsWith('+') ? '#22C55E' : '#EF4444',
          background: change.startsWith('+') ? '#DCFCE7' : '#FEE2E2',
          padding: '2px 8px', borderRadius: 20
        }}>{change}</span>
      </div>
    </div>
  )
}
