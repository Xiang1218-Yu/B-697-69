import { useState, useEffect, useRef, useCallback } from 'react'

const COLORS = [
  'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-purple-500',
  'bg-pink-500', 'bg-indigo-500', 'bg-teal-500', 'bg-orange-500'
]

function DanmakuAnimation({ items, isPlaying, duration, onComplete, finalResult }) {
  const [danmakuList, setDanmakuList] = useState([])
  const [highlightedItem, setHighlightedItem] = useState(null)
  const containerRef = useRef(null)
  const animationRef = useRef(null)
  const startTimeRef = useRef(null)
  const danmakuIdRef = useRef(0)
  const spawnIntervalRef = useRef(null)

  const spawnDanmaku = useCallback(() => {
    if (items.length === 0) return

    const randomItem = items[Math.floor(Math.random() * items.length)]
    const containerHeight = containerRef.current?.clientHeight || 200
    const trackCount = 5
    const track = Math.floor(Math.random() * trackCount)
    const y = 20 + track * ((containerHeight - 40) / trackCount)
    const color = COLORS[Math.floor(Math.random() * COLORS.length)]
    const size = Math.random() > 0.5 ? 'text-base' : 'text-lg'
    const speed = 4 + Math.random() * 4

    const newDanmaku = {
      id: danmakuIdRef.current++,
      item: randomItem,
      y,
      color,
      size,
      speed,
      x: 100,
      opacity: 1,
    }

    setDanmakuList(prev => [...prev, newDanmaku])
  }, [items])

  useEffect(() => {
    if (isPlaying && items.length > 0) {
      startTimeRef.current = Date.now()
      setDanmakuList([])
      setHighlightedItem(null)
      
      spawnIntervalRef.current = setInterval(() => {
        spawnDanmaku()
      }, 150)

      const animate = () => {
        const elapsed = Date.now() - startTimeRef.current
        const progress = Math.min(elapsed / duration, 1)

        setDanmakuList(prev => {
          return prev
            .map(d => ({
              ...d,
              x: d.x - d.speed * (1 - progress * 0.5),
              opacity: progress > 0.8 ? 1 - (progress - 0.8) * 5 : 1,
            }))
            .filter(d => d.x > -30 && d.opacity > 0)
        })

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animate)
        } else {
          clearInterval(spawnIntervalRef.current)
          setDanmakuList([])
          if (onComplete) {
            onComplete()
          }
        }
      }

      animationRef.current = requestAnimationFrame(animate)
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      if (spawnIntervalRef.current) {
        clearInterval(spawnIntervalRef.current)
      }
      setDanmakuList([])
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      if (spawnIntervalRef.current) {
        clearInterval(spawnIntervalRef.current)
      }
    }
  }, [isPlaying, items, spawnDanmaku])

  useEffect(() => {
    if (!isPlaying && finalResult) {
      setHighlightedItem(finalResult)
    }
  }, [isPlaying, finalResult])

  return (
    <div 
      ref={containerRef}
      className="relative overflow-hidden rounded-xl h-64 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900"
    >
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          ></div>
        ))}
      </div>

      {danmakuList.map(danmaku => (
        <div
          key={danmaku.id}
          className={`absolute px-3 py-1 rounded-full text-white font-bold shadow-lg whitespace-nowrap ${danmaku.color} ${danmaku.size}`}
          style={{
            left: `${danmaku.x}%`,
            top: danmaku.y,
            opacity: danmaku.opacity,
            transform: 'translateX(-50%)',
            transition: 'opacity 0.3s',
          }}
        >
          <span className="mr-1">{danmaku.item.number}</span>
          <span>{danmaku.item.name}</span>
        </div>
      ))}

      {highlightedItem && !isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
          <div className="animate-bounce">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-2xl shadow-2xl border-4 border-white">
                <div className="text-center">
                  <div className="text-5xl font-extrabold mb-1 drop-shadow-lg">
                    {highlightedItem.number}
                  </div>
                  <div className="text-2xl font-bold">
                    {highlightedItem.name}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {isPlaying && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white/60 text-sm font-medium animate-pulse">
          💬 弹幕纷飞中...
        </div>
      )}
    </div>
  )
}

export default DanmakuAnimation
