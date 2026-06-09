import { useState, useEffect, useRef } from 'react'

export default function SlotMachineAnimation({ items, targetResults, duration, isDrawing, onComplete }) {
  const [reelDisplays, setReelDisplays] = useState([])
  const [stoppedReels, setStoppedReels] = useState([])
  const [isFinished, setIsFinished] = useState(false)
  const timersRef = useRef([])
  const reelCount = Math.min(targetResults.length || 1, 3)

  useEffect(() => {
    if (!isDrawing || !items.length) return

    setIsFinished(false)
    setStoppedReels([])
    timersRef.current.forEach(t => { clearInterval(t); clearTimeout(t) })
    timersRef.current = []

    const initial = Array.from({ length: reelCount }, () => items[0])
    setReelDisplays(initial)

    const stopDelay = duration / (reelCount + 1)

    for (let reel = 0; reel < reelCount; reel++) {
      let idx = Math.floor(Math.random() * items.length)

      const spinInterval = setInterval(() => {
        idx = (idx + 1) % items.length
        setReelDisplays(prev => {
          const updated = [...prev]
          updated[reel] = items[idx]
          return updated
        })
      }, 80)

      const stopTime = stopDelay * (reel + 1)
      const stopTimer = setTimeout(() => {
        clearInterval(spinInterval)
        const target = targetResults[reel] || targetResults[0]
        setReelDisplays(prev => {
          const updated = [...prev]
          updated[reel] = target
          return updated
        })
        setStoppedReels(prev => [...prev, reel])
      }, stopTime)

      timersRef.current.push(spinInterval, stopTimer)
    }

    const totalTime = stopDelay * reelCount + 800
    const completeTimer = setTimeout(() => {
      setIsFinished(true)
      setTimeout(() => onComplete(), 600)
    }, totalTime)
    timersRef.current.push(completeTimer)

    return () => {
      timersRef.current.forEach(t => { clearInterval(t); clearTimeout(t) })
      timersRef.current = []
    }
  }, [isDrawing])

  const getReelNeighbors = (reelIndex) => {
    const current = reelDisplays[reelIndex]
    if (!current) return { top: null, middle: null, bottom: null }
    const currentIdx = items.findIndex(item => item.id === current.id)
    const topIdx = (currentIdx - 1 + items.length) % items.length
    const bottomIdx = (currentIdx + 1) % items.length
    return {
      top: items[topIdx],
      middle: current,
      bottom: items[bottomIdx],
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-full py-4">
      <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className={isFinished ? '' : 'animate-bounce'}>🎰</span>
        <span>{isFinished ? '🎉 开奖!' : '老虎机旋转中...'}</span>
      </h3>

      <div className="relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-4 shadow-2xl">
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex gap-1">
          {Array.from({ length: 5 }, (_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${isFinished ? 'bg-yellow-400' : 'bg-red-400'}`}
              style={{ animation: isFinished ? 'none' : `blink 0.5s ease-in-out ${i * 0.1}s infinite alternate` }}
            />
          ))}
        </div>

        <div className="flex gap-3 items-center">
          {Array.from({ length: reelCount }, (_, reel) => {
            const neighbors = getReelNeighbors(reel)
            const isStopped = stoppedReels.includes(reel)
            return (
              <div
                key={reel}
                className="relative"
              >
                <div className="w-24 overflow-hidden rounded-lg border-2 bg-gradient-to-b from-gray-700 to-gray-800"
                  style={{ borderColor: isStopped ? '#facc15' : '#4b5563' }}
                >
                  <div className={`transition-all duration-300 ${isStopped ? 'scale-105' : ''}`}>
                    {[neighbors.top, neighbors.middle, neighbors.bottom].map((item, row) => (
                      <div
                        key={row}
                        className={`h-16 flex items-center justify-center ${
                          row === 1
                            ? isStopped
                              ? 'bg-gradient-to-b from-yellow-500/20 to-amber-500/20 border-y-2 border-yellow-400/50'
                              : 'bg-gradient-to-b from-gray-600/50 to-gray-700/50 border-y border-gray-500/30'
                            : 'bg-gray-800/50'
                        }`}
                      >
                        {item && (
                          <div className="text-center">
                            <div className={`text-lg font-extrabold ${
                              row === 1 && isStopped
                                ? 'bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent'
                                : row === 1
                                  ? 'text-white'
                                  : 'text-gray-400'
                            }`}>
                              {item.number}
                            </div>
                            <div className={`text-xs font-bold ${
                              row === 1 && isStopped ? 'text-yellow-300' : row === 1 ? 'text-gray-300' : 'text-gray-500'
                            }`}>
                              {item.name}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-16 pointer-events-none">
          <div className="relative h-full">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500 rounded-full opacity-60" />
            <div className="absolute right-0 top-0 bottom-0 w-1 bg-red-500 rounded-full opacity-60" />
          </div>
        </div>

        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          {Array.from({ length: 5 }, (_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${isFinished ? 'bg-yellow-400' : 'bg-red-400'}`}
              style={{ animation: isFinished ? 'none' : `blink 0.5s ease-in-out ${i * 0.1 + 0.3}s infinite alternate` }}
            />
          ))}
        </div>
      </div>

      {isFinished && targetResults.length > reelCount && (
        <div className="mt-3 flex flex-wrap gap-2 justify-center">
          {targetResults.slice(reelCount).map((item) => (
            <span
              key={item.id}
              className="px-3 py-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full text-xs font-bold"
            >
              {item.name}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
