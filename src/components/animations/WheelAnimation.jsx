import { useState, useEffect, useRef } from 'react'

const SEGMENT_COLORS = [
  '#3b82f6', '#8b5cf6', '#ec4899', '#f97316',
  '#10b981', '#06b6d4', '#f59e0b', '#ef4444',
  '#6366f1', '#14b8a6', '#f43f5e', '#84cc16',
]

export default function WheelAnimation({ items, targetResults, duration, isDrawing, onComplete }) {
  const [rotation, setRotation] = useState(0)
  const [isSpinning, setIsSpinning] = useState(false)
  const [isFinished, setIsFinished] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!isDrawing || !items.length || !targetResults.length) return

    setIsFinished(false)
    setIsSpinning(true)

    const sliceAngle = 360 / items.length
    const targetIndex = items.findIndex(item => item.id === targetResults[0].id)
    const targetEffective = (360 - (sliceAngle * targetIndex + sliceAngle / 2) + 360) % 360
    const currentEffective = rotation % 360
    const additionalAngle = (targetEffective - currentEffective + 360) % 360
    const fullSpins = (5 + Math.floor(Math.random() * 3)) * 360
    const newRotation = rotation + fullSpins + additionalAngle

    setRotation(newRotation)

    timerRef.current = setTimeout(() => {
      setIsSpinning(false)
      setIsFinished(true)
      setTimeout(() => onComplete(), 600)
    }, duration)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [isDrawing])

  const sliceAngle = items.length ? 360 / items.length : 0
  const wheelSize = 280
  const textRadius = wheelSize * 0.35

  const conicGradient = items.length
    ? items
        .map((_, i) => {
          const color = SEGMENT_COLORS[i % SEGMENT_COLORS.length]
          return `${color} ${sliceAngle * i}deg ${sliceAngle * (i + 1)}deg`
        })
        .join(', ')
    : ''

  return (
    <div className="flex flex-col items-center justify-center h-full py-2">
      <h3 className="text-base font-bold text-gray-800 mb-2 flex items-center gap-2">
        <span className={isSpinning ? 'animate-spin' : ''}>🎡</span>
        <span>{isFinished ? '🎉 抽签完成!' : isSpinning ? '转盘旋转中...' : '转盘抽签'}</span>
      </h3>

      <div className="relative" style={{ width: wheelSize, height: wheelSize }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-10 text-2xl drop-shadow-lg">
          🔻
        </div>

        <div
          className="w-full h-full rounded-full border-4 border-gray-200 shadow-2xl overflow-hidden relative"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning
              ? `transform ${duration}ms cubic-bezier(0.17, 0.67, 0.12, 0.99)`
              : 'none',
          }}
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{ background: `conic-gradient(${conicGradient})` }}
          />

          {items.map((item, i) => {
            const angle = sliceAngle * i + sliceAngle / 2
            return (
              <div
                key={item.id}
                className="absolute"
                style={{
                  top: '50%',
                  left: '50%',
                  width: 0,
                  height: 0,
                  transform: `rotate(${angle}deg)`,
                }}
              >
                <span
                  className="absolute text-white font-bold whitespace-nowrap"
                  style={{
                    left: `${textRadius * 0.3}px`,
                    top: '-7px',
                    fontSize: items.length > 12 ? '9px' : items.length > 8 ? '10px' : '12px',
                    textShadow: '0 1px 3px rgba(0,0,0,0.6)',
                  }}
                >
                  {item.name}
                </span>
              </div>
            )
          })}

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center text-lg border-2 border-gray-100">
              🎯
            </div>
          </div>
        </div>
      </div>

      {isFinished && targetResults.length > 1 && (
        <div className="mt-2 flex flex-wrap gap-2 justify-center">
          {targetResults.slice(1).map((item) => (
            <span
              key={item.id}
              className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-xs font-bold"
            >
              {item.name}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
