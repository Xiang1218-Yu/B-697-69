import { useState, useEffect, useRef } from 'react'

function ScrollAnimation({ items, isPlaying, duration, onComplete, finalResult }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const animationRef = useRef(null)
  const startTimeRef = useRef(null)

  useEffect(() => {
    if (isPlaying && items.length > 0) {
      startTimeRef.current = Date.now()
      animate()
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPlaying, items])

  useEffect(() => {
    if (!isPlaying && finalResult) {
      const finalIndex = items.findIndex(item => item.id === finalResult.id)
      if (finalIndex >= 0) {
        setCurrentIndex(finalIndex)
      }
    }
  }, [isPlaying, finalResult, items])

  const animate = () => {
    const elapsed = Date.now() - startTimeRef.current
    const progress = Math.min(elapsed / duration, 1)

    const easeOut = 1 - Math.pow(1 - progress, 3)
    const interval = 50 + easeOut * 200

    const randomIndex = Math.floor(Math.random() * items.length)
    setCurrentIndex(randomIndex)

    if (progress < 1) {
      animationRef.current = setTimeout(() => {
        animate()
      }, interval)
    } else {
      if (onComplete) {
        onComplete()
      }
    }
  }

  const currentItem = items[currentIndex] || items[0]

  if (!currentItem) return null

  return (
    <div className="relative overflow-hidden rounded-xl h-48 flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-0 right-0 top-0 h-16 bg-gradient-to-b from-white to-transparent z-10"></div>
        <div className="absolute left-0 right-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent z-10"></div>
      </div>
      
      <div 
        className={`text-center transition-all duration-100 ${
          isPlaying ? 'scale-110' : 'scale-100'
        }`}
      >
        <div className="text-6xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
          {currentItem.number}
        </div>
        <div className="text-2xl font-bold text-gray-800">
          {currentItem.name}
        </div>
      </div>

      <div className="absolute left-4 right-4 top-1/2 h-0.5 -translate-y-1/2 border-t-2 border-dashed border-blue-300 z-20 pointer-events-none"></div>
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 border-l-2 border-dashed border-purple-300 z-20 pointer-events-none"></div>
    </div>
  )
}

export default ScrollAnimation
