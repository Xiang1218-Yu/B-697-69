import { useState, useEffect, useRef } from 'react'

function DanmakuAnimation({ items, isPlaying, duration = 2500, onComplete, result }) {
  const [danmakuList, setDanmakuList] = useState([])
  const [showResult, setShowResult] = useState(false)
  const animationRef = useRef(null)
  const startTimeRef = useRef(null)
  const danmakuIdRef = useRef(0)
  const containerRef = useRef(null)

  useEffect(() => {
    if (!isPlaying || items.length === 0) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      return
    }

    startTimeRef.current = performance.now()
    setDanmakuList([])
    setShowResult(false)
    danmakuIdRef.current = 0

    const colors = [
      'text-blue-600',
      'text-purple-600',
      'text-orange-500',
      'text-pink-600',
      'text-green-600',
      'text-teal-600',
      'text-indigo-600',
      'text-red-500',
    ]

    const createDanmaku = () => {
      const randomItem = items[Math.floor(Math.random() * items.length)]
      const randomColor = colors[Math.floor(Math.random() * colors.length)]
      const randomTop = Math.random() * 80 + 5
      const randomSpeed = 3 + Math.random() * 4
      const randomSize = 14 + Math.random() * 10

      danmakuIdRef.current += 1
      return {
        id: danmakuIdRef.current,
        item: randomItem,
        color: randomColor,
        top: randomTop,
        speed: randomSpeed,
        size: randomSize,
        left: 100,
      }
    }

    const animate = (currentTime) => {
      const elapsed = currentTime - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)

      if (Math.random() < 0.3) {
        setDanmakuList(prev => [...prev, createDanmaku()])
      }

      setDanmakuList(prev => 
        prev
          .map(d => ({ ...d, left: d.left - d.speed * 0.5 }))
          .filter(d => d.left > -50)
      )

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate)
      } else {
        setDanmakuList([])
        setShowResult(true)
        if (onComplete) {
          setTimeout(onComplete, 800)
        }
      }
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPlaying, items, duration, result, onComplete])

  if (!isPlaying && !showResult) {
    return null
  }

  return (
    <div className="relative overflow-hidden rounded-xl shadow-2xl p-4 border-2 border-cyan-300 bg-gradient-to-br from-cyan-50 to-blue-50">
      <div className="relative text-center">
        <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <span className="animate-pulse">💬</span>
          <span>弹幕抽签中...</span>
        </h3>
        
        <div 
          ref={containerRef}
          className="relative h-48 bg-gradient-to-b from-gray-900 to-gray-800 rounded-lg overflow-hidden shadow-inner"
        >
          {danmakuList.map(danmaku => (
            <div
              key={danmaku.id}
              className={`absolute font-bold whitespace-nowrap ${danmaku.color}`}
              style={{
                top: `${danmaku.top}%`,
                left: `${danmaku.left}%`,
                fontSize: `${danmaku.size}px`,
                textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                transform: 'translateY(-50%)',
              }}
            >
              {danmaku.item.number} - {danmaku.item.name}
            </div>
          ))}
          
          {showResult && result && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-bounce">
                <div className="bg-white rounded-2xl shadow-2xl p-6 border-4 border-yellow-400">
                  <div className="text-4xl font-extrabold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent mb-2">
                    🎉 {result.number} 🎉
                  </div>
                  <div className="text-xl font-bold text-gray-800">
                    {result.name}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DanmakuAnimation
