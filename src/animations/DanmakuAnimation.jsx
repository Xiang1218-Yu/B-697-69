import { useEffect, useRef, useState } from 'react'

/**
 * 弹幕动画
 * 职责：让候选项以飞行弹幕形式从右向左飘过，当前显示项居中放大高亮
 */
function DanmakuAnimation({ items, currentDisplay }) {
  const [bullets, setBullets] = useState([])
  const idRef = useRef(0)
  const containerRef = useRef(null)

  useEffect(() => {
    if (!currentDisplay) {
      setBullets([])
      return
    }
    const id = ++idRef.current
    const top = 10 + Math.random() * 70
    const duration = 1800 + Math.random() * 800
    const newBullet = {
      key: id,
      item: currentDisplay,
      top,
      duration,
    }
    setBullets((prev) => [...prev.slice(-7), newBullet])
    const timer = setTimeout(() => {
      setBullets((prev) => prev.filter((b) => b.key !== id))
    }, duration)
    return () => clearTimeout(timer)
  }, [currentDisplay])

  return (
    <div
      ref={containerRef}
      className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 rounded-lg"
    >
      {/* 星空背景 */}
      <div className="absolute inset-0 opacity-30">
        {Array.from({ length: 20 }).map((_, i) => (
          <span
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: `${(i * 17) % 100}%`,
              left: `${(i * 23) % 100}%`,
              opacity: 0.4 + ((i * 7) % 6) / 10,
            }}
          ></span>
        ))}
      </div>

      {/* 飞行弹幕 */}
      {bullets.map((b) => (
        <div
          key={b.key}
          className="absolute whitespace-nowrap font-bold text-sm px-3 py-1 rounded-full shadow-lg"
          style={{
            top: `${b.top}%`,
            left: '100%',
            color: '#fff',
            backgroundColor: 'rgba(59, 130, 246, 0.8)',
            animation: `danmaku-fly ${b.duration}ms linear forwards`,
          }}
        >
          {b.item.number} {b.item.name}
        </div>
      ))}

      {/* 中心高亮 */}
      {currentDisplay && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="px-5 py-3 rounded-xl bg-white/95 shadow-2xl border-2 border-yellow-300 animate-pulse">
            <div className="text-center">
              <div className="text-3xl font-extrabold bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
                {currentDisplay.number}
              </div>
              <div className="text-sm font-bold text-gray-800">{currentDisplay.name}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DanmakuAnimation
