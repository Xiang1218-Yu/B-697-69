import { useState, useEffect, useRef } from 'react'

function SlotAnimation({ items, isPlaying, duration = 3500, onComplete, result }) {
  const [reels, setReels] = useState([[], [], []])
  const [stoppedReels, setStoppedReels] = useState([false, false, false])
  const animationRef = useRef(null)
  const startTimeRef = useRef(null)
  const reelSpeeds = useRef([0, 0, 0])

  useEffect(() => {
    if (items.length > 0) {
      const initialReels = [[], [], []]
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 20; j++) {
          const randomIndex = Math.floor(Math.random() * items.length)
          initialReels[i].push(items[randomIndex])
        }
      }
      setReels(initialReels)
    }
  }, [items])

  useEffect(() => {
    if (!isPlaying || items.length === 0) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      return
    }

    startTimeRef.current = performance.now()
    setStoppedReels([false, false, false])
    reelSpeeds.current = [8, 8, 8]

    const stopDelays = [duration * 0.5, duration * 0.7, duration * 0.9]

    const animate = (currentTime) => {
      const elapsed = currentTime - startTimeRef.current
      
      const newReels = reels.map((reel, reelIndex) => {
        if (stoppedReels[reelIndex]) {
          return reel
        }

        const speed = reelSpeeds.current[reelIndex]
        const newReel = [...reel]
        
        for (let i = 0; i < Math.floor(speed); i++) {
          const randomIndex = Math.floor(Math.random() * items.length)
          newReel.unshift(items[randomIndex])
          newReel.pop()
        }

        if (elapsed > stopDelays[reelIndex]) {
          reelSpeeds.current[reelIndex] *= 0.9
          
          if (reelSpeeds.current[reelIndex] < 0.5) {
            setStoppedReels(prev => {
              const newStopped = [...prev]
              newStopped[reelIndex] = true
              return newStopped
            })
            
            if (result) {
              const resultReel = []
              for (let j = 0; j < 20; j++) {
                resultReel.push(result)
              }
              return resultReel
            }
          }
        }

        return newReel
      })

      setReels(newReels)

      if (!stoppedReels.every(s => s)) {
        animationRef.current = requestAnimationFrame(animate)
      } else {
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
  }, [isPlaying, items, duration, result, onComplete])

  if (reels[0].length === 0) {
    return null
  }

  const allStopped = stoppedReels.every(s => s)

  return (
    <div className="relative overflow-hidden rounded-xl shadow-2xl p-4 border-2 border-yellow-400 bg-gradient-to-br from-yellow-50 to-orange-50">
      <div className="relative text-center">
        <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <span className={isPlaying ? 'animate-bounce' : ''}>🎰</span>
          <span>老虎机抽签中...</span>
        </h3>
        
        <div className="relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-3 shadow-inner">
          <div className="flex gap-2 justify-center">
            {reels.map((reel, reelIndex) => (
              <div 
                key={reelIndex}
                className="relative w-24 h-32 bg-white rounded-lg overflow-hidden shadow-inner border-2 border-gray-300"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/20 pointer-events-none z-10"></div>
                <div className="absolute top-1/2 left-0 right-0 h-12 -translate-y-1/2 border-y-2 border-yellow-400 pointer-events-none z-10"></div>
                
                <div 
                  className="flex flex-col items-center"
                  style={{
                    transform: `translateY(-${Math.floor(reels[reelIndex].length / 2) * 32 + 16}px)`,
                  }}
                >
                  {reel.slice(0, 10).map((item, index) => (
                    <div 
                      key={`${reelIndex}-${index}-${item.id}`}
                      className="h-12 flex flex-col items-center justify-center w-full"
                    >
                      <div className="text-xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {item.number}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center gap-2 mt-3">
            {stoppedReels.map((stopped, index) => (
              <div 
                key={index}
                className={`w-3 h-3 rounded-full ${stopped ? 'bg-green-400' : 'bg-red-500 animate-pulse'}`}
              ></div>
            ))}
          </div>
        </div>
        
        {allStopped && result && (
          <div className="mt-4 inline-block bg-white rounded-xl shadow-lg p-3 border-2 border-yellow-400">
            <div className="text-2xl font-extrabold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
              {result.number}
            </div>
            <div className="text-sm font-bold text-gray-700">
              {result.name}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SlotAnimation
