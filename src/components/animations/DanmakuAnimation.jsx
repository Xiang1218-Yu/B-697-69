import { useState, useEffect, useRef } from 'react'

export default function DanmakuAnimation({ items, targetResults, duration, isDrawing, onComplete }) {
  const [danmakus, setDanmakus] = useState([])
  const [isFinished, setIsFinished] = useState(false)
  const [highlightedIds, setHighlightedIds] = useState([])
  const timersRef = useRef([])
  const idRef = useRef(0)

  useEffect(() => {
    if (!isDrawing || !items.length) return

    setIsFinished(false)
    setHighlightedIds([])
    setDanmakus([])
    timersRef.current.forEach(t => { clearInterval(t); clearTimeout(t) })
    timersRef.current = []

    const spawnInterval = setInterval(() => {
      const randomItem = items[Math.floor(Math.random() * items.length)]
      const newDanmaku = {
        id: idRef.current++,
        item: randomItem,
        top: Math.random() * 75 + 8,
        speed: Math.random() * 3 + 4,
        fontSize: Math.random() * 6 + 14,
        isHighlight: false,
      }
      setDanmakus(prev => [...prev.slice(-40), newDanmaku])
    }, 150)

    timersRef.current.push(spawnInterval)

    const finishTimer = setTimeout(() => {
      clearInterval(spawnInterval)

      const targetIds = targetResults.map(r => r.id)
      setHighlightedIds(targetIds)

      const highlightDanmakus = targetResults.map((target, i) => ({
        id: idRef.current++,
        item: target,
        top: 25 + i * 18,
        speed: 0,
        fontSize: 22,
        isHighlight: true,
      }))
      setDanmakus(prev => [...prev, ...highlightDanmakus])

      setIsFinished(true)
      setTimeout(() => onComplete(), 1000)
    }, duration)

    timersRef.current.push(finishTimer)

    return () => {
      timersRef.current.forEach(t => { clearInterval(t); clearTimeout(t) })
      timersRef.current = []
    }
  }, [isDrawing])

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div className="absolute top-2 left-0 right-0 text-center z-20">
        <h3 className="text-base font-bold text-gray-800 flex items-center justify-center gap-2">
          <span>💬</span>
          <span>{isFinished ? '🎉 命中!' : '弹幕抽签中...'}</span>
        </h3>
      </div>

      <div className="absolute inset-0">
        {danmakus.map((d) => (
          <div
            key={d.id}
            className={`absolute whitespace-nowrap font-bold select-none ${
              d.isHighlight
                ? 'z-10 left-1/2 -translate-x-1/2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-5 py-2 rounded-full shadow-lg shadow-red-300/50 text-xl animate-bounce'
                : highlightedIds.includes(d.item.id)
                  ? 'text-yellow-500 drop-shadow-lg font-extrabold'
                  : 'text-gray-600 opacity-60'
            }`}
            style={
              d.isHighlight
                ? { top: `${d.top}%` }
                : {
                    top: `${d.top}%`,
                    right: '-150px',
                    fontSize: `${d.fontSize}px`,
                    animation: `danmaku-fly ${d.speed}s linear forwards`,
                  }
            }
          >
            {d.item.name}
            {d.isHighlight && (
              <span className="ml-2 text-sm">({d.item.number})</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
