import { useState, useEffect, useRef } from 'react'

function ScrollAnimation({ items, isPlaying, duration = 3000, onComplete, result }) {
  const [currentItem, setCurrentItem] = useState(null)
  const animationRef = useRef(null)
  const startTimeRef = useRef(null)

  useEffect(() => {
    if (!isPlaying || items.length === 0) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      return
    }

    startTimeRef.current = performance.now()
    setCurrentItem(items[0])

    const animate = (currentTime) => {
      const elapsed = currentTime - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)
      
      const easeOut = 1 - Math.pow(1 - progress, 3)
      const interval = 50 + easeOut * 200
      
      const frameCount = Math.floor(elapsed / interval)
      const randomIndex = Math.floor(Math.random() * items.length)
      setCurrentItem(items[randomIndex])

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate)
      } else {
        if (result) {
          setCurrentItem(result)
        }
        if (onComplete) {
          setTimeout(onComplete, 300)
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

  if (!currentItem && !isPlaying) {
    return null
  }

  return (
    <div className="relative overflow-hidden rounded-xl shadow-2xl p-6 border-2 border-blue-300 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-400 to-orange-400 opacity-10"></div>
      <div className="relative text-center">
        <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <span className="animate-spin">🎲</span>
          <span>滚动抽签中...</span>
        </h3>
        {currentItem && (
          <div className={`inline-block bg-white rounded-xl shadow-2xl p-6 border-2 border-white/50 transition-all duration-100 ${isPlaying ? 'scale-100' : 'scale-110'}`}>
            <div className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2 drop-shadow-lg">
              {currentItem.number}
            </div>
            <div className="text-xl font-bold text-gray-800">
              {currentItem.name}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ScrollAnimation
