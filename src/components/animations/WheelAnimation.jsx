import { useState, useEffect, useRef } from 'react'

const COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
  '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
  '#BB8FCE', '#85C1E9', '#F8B500', '#FF8C00'
]

function WheelAnimation({ items, isPlaying, duration, onComplete, finalResult }) {
  const [rotation, setRotation] = useState(0)
  const [isSpinning, setIsSpinning] = useState(false)
  const animationRef = useRef(null)
  const startTimeRef = useRef(null)
  const startRotationRef = useRef(0)
  const targetRotationRef = useRef(0)

  useEffect(() => {
    if (isPlaying && items.length > 0) {
      startTimeRef.current = Date.now()
      startRotationRef.current = rotation
      targetRotationRef.current = startRotationRef.current + 360 * 5 + Math.random() * 360
      setIsSpinning(true)
      animate()
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      setIsSpinning(false)
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPlaying, items])

  useEffect(() => {
    if (!isPlaying && finalResult && items.length > 0) {
      const finalIndex = items.findIndex(item => item.id === finalResult.id)
      if (finalIndex >= 0) {
        const segmentAngle = 360 / items.length
        const targetAngle = 360 - (finalIndex * segmentAngle + segmentAngle / 2)
        setRotation(prev => {
          const current = prev % 360
          const diff = targetAngle - current
          return prev + 360 * 2 + diff
        })
      }
    }
  }, [isPlaying, finalResult, items])

  const animate = () => {
    const elapsed = Date.now() - startTimeRef.current
    const progress = Math.min(elapsed / duration, 1)

    const easeOut = 1 - Math.pow(1 - progress, 4)
    const currentRotation = startRotationRef.current + (targetRotationRef.current - startRotationRef.current) * easeOut

    setRotation(currentRotation)

    if (progress < 1) {
      animationRef.current = requestAnimationFrame(animate)
    } else {
      setIsSpinning(false)
      if (onComplete) {
        onComplete()
      }
    }
  }

  const segmentAngle = 360 / Math.max(items.length, 1)
  const wheelSize = 280

  return (
    <div className="relative flex items-center justify-center h-64">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20">
        <div className="w-0 h-0 border-l-8 border-r-8 border-t-16 border-l-transparent border-r-transparent border-t-red-500 drop-shadow-lg"></div>
      </div>

      <div 
        className="relative rounded-full shadow-2xl border-8 border-white overflow-hidden"
        style={{ 
          width: wheelSize, 
          height: wheelSize,
          transform: `rotate(${rotation}deg)`,
          transition: isSpinning ? 'none' : 'transform 0.5s ease-out'
        }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {items.map((item, index) => {
            const startAngle = index * segmentAngle - 90
            const endAngle = startAngle + segmentAngle
            const startRad = (startAngle * Math.PI) / 180
            const endRad = (endAngle * Math.PI) / 180
            
            const x1 = 100 + 100 * Math.cos(startRad)
            const y1 = 100 + 100 * Math.sin(startRad)
            const x2 = 100 + 100 * Math.cos(endRad)
            const y2 = 100 + 100 * Math.sin(endRad)
            
            const largeArc = segmentAngle > 180 ? 1 : 0
            const color = COLORS[index % COLORS.length]

            const midAngle = (startAngle + endAngle) / 2
            const midRad = (midAngle * Math.PI) / 180
            const textX = 100 + 60 * Math.cos(midRad)
            const textY = 100 + 60 * Math.sin(midRad)
            const textRotation = midAngle + 90

            return (
              <g key={item.id}>
                <path
                  d={`M 100 100 L ${x1} ${y1} A 100 100 0 ${largeArc} 1 ${x2} ${y2} Z`}
                  fill={color}
                  stroke="#fff"
                  strokeWidth="2"
                />
                <text
                  x={textX}
                  y={textY}
                  fill="#fff"
                  fontSize="10"
                  fontWeight="bold"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  transform={`rotate(${textRotation}, ${textX}, ${textY})`}
                  style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}
                >
                  {item.number}
                </text>
              </g>
            )
          })}
          <circle cx="100" cy="100" r="20" fill="#fff" stroke="#ddd" strokeWidth="3" />
          <circle cx="100" cy="100" r="12" fill="url(#centerGradient)" />
          <defs>
            <radialGradient id="centerGradient">
              <stop offset="0%" stopColor="#FFD700" />
              <stop offset="100%" stopColor="#FFA500" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  )
}

export default WheelAnimation
