import { useState, useEffect, useRef } from 'react'

const REEL_COUNT = 3
const ITEM_HEIGHT = 80
const VISIBLE_ITEMS = 3

function SlotMachineAnimation({ items, isPlaying, duration, onComplete, finalResult }) {
  const [reels, setReels] = useState(Array(REEL_COUNT).fill(0))
  const [spinningReels, setSpinningReels] = useState(Array(REEL_COUNT).fill(false))
  const animationRefs = useRef(Array(REEL_COUNT).fill(null))
  const startTimeRefs = useRef(Array(REEL_COUNT).fill(null))
  const startPositionsRef = useRef(Array(REEL_COUNT).fill(0))
  const targetPositionsRef = useRef(Array(REEL_COUNT).fill(0))

  useEffect(() => {
    if (isPlaying && items.length > 0) {
      const newSpinning = Array(REEL_COUNT).fill(true)
      setSpinningReels(newSpinning)
      
      for (let i = 0; i < REEL_COUNT; i++) {
        startTimeRefs.current[i] = Date.now()
        startPositionsRef.current[i] = reels[i]
        targetPositionsRef.current[i] = reels[i] + items.length * 10 + Math.floor(Math.random() * items.length)
        animateReel(i)
      }
    } else {
      animationRefs.current.forEach(ref => {
        if (ref) cancelAnimationFrame(ref)
      })
      setSpinningReels(Array(REEL_COUNT).fill(false))
    }

    return () => {
      animationRefs.current.forEach(ref => {
        if (ref) cancelAnimationFrame(ref)
      })
    }
  }, [isPlaying, items])

  useEffect(() => {
    if (!isPlaying && finalResult && items.length > 0) {
      const finalIndex = items.findIndex(item => item.id === finalResult.id)
      if (finalIndex >= 0) {
        setReels(Array(REEL_COUNT).fill(finalIndex))
      }
    }
  }, [isPlaying, finalResult, items])

  const animateReel = (reelIndex) => {
    const animate = () => {
      const reelDuration = duration - reelIndex * 500
      const elapsed = Date.now() - startTimeRefs.current[reelIndex]
      const progress = Math.min(elapsed / reelDuration, 1)

      const easeOut = 1 - Math.pow(1 - progress, 5)
      const currentPos = startPositionsRef.current[reelIndex] + 
        (targetPositionsRef.current[reelIndex] - startPositionsRef.current[reelIndex]) * easeOut

      setReels(prev => {
        const newReels = [...prev]
        newReels[reelIndex] = currentPos
        return newReels
      })

      if (progress < 1) {
        animationRefs.current[reelIndex] = requestAnimationFrame(animate)
      } else {
        setSpinningReels(prev => {
          const newSpinning = [...prev]
          newSpinning[reelIndex] = false
          return newSpinning
        })
        
        if (reelIndex === REEL_COUNT - 1 && onComplete) {
          setTimeout(() => onComplete(), 300)
        }
      }
    }
    animate()
  }

  const getVisibleItems = (reelIndex, position) => {
    const result = []
    const totalItems = items.length
    const pos = Math.floor(position)
    
    for (let i = -1; i <= 1; i++) {
      const idx = ((pos + i) % totalItems + totalItems) % totalItems
      result.push(items[idx])
    }
    return result
  }

  return (
    <div className="relative flex items-center justify-center h-64 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl p-4 shadow-2xl">
      <div className="absolute inset-4 border-4 border-yellow-500 rounded-xl pointer-events-none z-20"></div>
      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-yellow-500/50 -translate-y-1/2 z-10"></div>
      
      <div className="flex gap-2 bg-gray-900 p-3 rounded-lg shadow-inner">
        {Array(REEL_COUNT).fill(null).map((_, reelIndex) => {
          const visibleItems = getVisibleItems(reelIndex, reels[reelIndex])
          const offset = -(reels[reelIndex] % 1) * ITEM_HEIGHT
          const isSpinning = spinningReels[reelIndex]
          
          return (
            <div 
              key={reelIndex}
              className="relative w-20 bg-white rounded-lg overflow-hidden shadow-lg border-2 border-gray-300"
              style={{ height: ITEM_HEIGHT * VISIBLE_ITEMS }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white z-10 pointer-events-none"></div>
              
              <div 
                className="absolute left-0 right-0 transition-none"
                style={{ 
                  transform: `translateY(${offset}px)`,
                  top: ITEM_HEIGHT
                }}
              >
                {visibleItems.map((item, idx) => (
                  <div 
                    key={`${item.id}-${idx}`}
                    className={`flex flex-col items-center justify-center font-bold transition-transform ${
                      isSpinning ? 'blur-[1px]' : ''
                    }`}
                    style={{ height: ITEM_HEIGHT }}
                  >
                    <div className="text-2xl text-blue-600">{item.number}</div>
                    <div className="text-sm text-gray-700">{item.name}</div>
                  </div>
                ))}
              </div>

              {!isSpinning && !isPlaying && finalResult && (
                <div className="absolute inset-0 border-4 border-yellow-400 rounded animate-pulse pointer-events-none"></div>
              )}
            </div>
          )
        })}
      </div>

      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-gray-900 px-4 py-1 rounded-full text-xs font-bold shadow-lg">
        🎰 SLOT MACHINE
      </div>
    </div>
  )
}

export default SlotMachineAnimation
