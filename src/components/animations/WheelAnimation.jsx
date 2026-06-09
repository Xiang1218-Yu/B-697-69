import { useState, useEffect, useRef } from 'react'

function WheelAnimation({ items, isPlaying, duration = 4000, onComplete, result }) {
  const [rotation, setRotation] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const animationRef = useRef(null)
  const startTimeRef = useRef(null)
  const startRotationRef = useRef(0)
  const displayItems = useRef([])

  useEffect(() => {
    if (items.length > 0) {
      displayItems.current = items.slice(0, Math.min(items.length, 12))
    }
  }, [items])

  useEffect(() => {
    if (!isPlaying || displayItems.current.length === 0) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      return
    }

    startTimeRef.current = performance.now()
    startRotationRef.current = rotation
    
    const resultIndex = result 
      ? displayItems.current.findIndex(item => item.id === result.id)
      : Math.floor(Math.random() * displayItems.current.length)
    
    const targetRotation = startRotationRef.current + 360 * 5 + (360 - (resultIndex * (360 / displayItems.current.length)))

    const animate = (currentTime) => {
      const elapsed = currentTime - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)
      
      const easeOut = 1 - Math.pow(1 - progress, 4)
      const currentRotation = startRotationRef.current + (targetRotation - startRotationRef.current) * easeOut
      
      setRotation(currentRotation)

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate)
      } else {
        setSelectedIndex(resultIndex)
        if (onComplete) {
          setTimeout(onComplete, 500)
        }
      }
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPlaying, duration, result, rotation, onComplete])

  if (displayItems.current.length === 0) {
    return null
  }

  const itemCount = displayItems.current.length
  const colors = [
    'from-blue-500 to-blue-600',
    'from-purple-500 to-purple-600',
    'from-orange-500 to-orange-600',
    'from-pink-500 to-pink-600',
    'from-green-500 to-green-600',
    'from-teal-500 to-teal-600',
    'from-indigo-500 to-indigo-600',
    'from-red-500 to-red-600',
    'from-yellow-500 to-yellow-600',
    'from-cyan-500 to-cyan-600',
    'from-rose-500 to-rose-600',
    'from-emerald-500 to-emerald-600',
  ]

  return (
    <div className="relative overflow-hidden rounded-xl shadow-2xl p-4 border-2 border-orange-300 bg-gradient-to-br from-orange-50 to-yellow-50">
      <div className="relative text-center">
        <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <span className="animate-spin">🎡</span>
          <span>转盘抽签中...</span>
        </h3>
        
        <div className="relative w-64 h-64 mx-auto">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
            <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-red-500 drop-shadow-lg"></div>
          </div>
          
          <div 
            className="w-full h-full rounded-full shadow-2xl border-4 border-white relative overflow-hidden"
            style={{ 
              transform: `rotate(${rotation}deg)`,
              transition: isPlaying ? 'none' : 'transform 0.1s ease-out'
            }}
          >
            {displayItems.current.map((item, index) => {
              const angle = (360 / itemCount) * index
              const colorIndex = index % colors.length
              return (
                <div
                  key={item.id}
                  className={`absolute w-full h-full bg-gradient-to-br ${colors[colorIndex]} ${selectedIndex === index ? 'ring-4 ring-yellow-400' : ''}`}
                  style={{
                    clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.tan((Math.PI / itemCount))}% 0%)`,
                    transform: `rotate(${angle}deg)`,
                    transformOrigin: 'center center',
                  }}
                >
                  <div 
                    className="absolute top-4 left-1/2 -translate-x-1/2 text-white font-bold text-xs whitespace-nowrap"
                    style={{ transform: `translateX(-50%) rotate(${180 / itemCount}deg)` }}
                  >
                    {item.number}
                  </div>
                </div>
              )
            })}
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border-4 border-gray-200">
              <span className="text-2xl">🎯</span>
            </div>
          </div>
        </div>
        
        {selectedIndex >= 0 && displayItems.current[selectedIndex] && (
          <div className="mt-4 inline-block bg-white rounded-xl shadow-lg p-3 border-2 border-yellow-300">
            <div className="text-2xl font-extrabold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              {displayItems.current[selectedIndex].number}
            </div>
            <div className="text-sm font-bold text-gray-700">
              {displayItems.current[selectedIndex].name}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default WheelAnimation
