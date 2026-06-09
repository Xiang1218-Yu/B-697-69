import { useState, useEffect, useRef } from 'react'

export default function ScrollAnimation({ items, targetResults, duration, isDrawing, onComplete }) {
  const [displayItem, setDisplayItem] = useState(null)
  const [isFinished, setIsFinished] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!isDrawing) {
      setIsFinished(false)
      return
    }
    if (!items.length || !targetResults.length) return

    const startTime = Date.now()
    let currentIndex = Math.floor(Math.random() * items.length)

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)

      if (progress >= 1) {
        setDisplayItem(targetResults[0])
        setIsFinished(true)
        setTimeout(() => onComplete(), 600)
        return
      }

      const easedInterval = 30 + progress * progress * progress * 500
      currentIndex = (currentIndex + 1) % items.length
      setDisplayItem(items[currentIndex])

      timerRef.current = setTimeout(animate, easedInterval)
    }

    timerRef.current = setTimeout(animate, 30)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [isDrawing])

  return (
    <div className="flex flex-col items-center justify-center h-full py-4">
      <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className={isDrawing && !isFinished ? 'animate-spin' : ''}>🎲</span>
        <span>{isFinished ? '🎉 抽签完成!' : '抽签中...'}</span>
      </h3>
      {displayItem && (
        <div
          className={`inline-block glass-dark rounded-xl shadow-2xl p-6 border-2 transition-all duration-500 ${
            isFinished
              ? 'border-yellow-400 scale-110 shadow-yellow-200/50'
              : 'border-white/50'
          }`}
        >
          <div className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            {displayItem.number}
          </div>
          <div className="text-xl font-bold text-gray-800">
            {displayItem.name}
          </div>
        </div>
      )}
      {isFinished && targetResults.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
          {targetResults.map((item) => (
            <span
              key={item.id}
              className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-sm font-bold"
            >
              {item.name}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
