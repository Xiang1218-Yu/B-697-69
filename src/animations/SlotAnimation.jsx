import { useMemo } from 'react'

/**
 * 老虎机动画
 * 职责：以三栏数字滚轮形式展示当前候选项
 */
function SlotAnimation({ items, currentDisplay }) {
  const reels = useMemo(() => {
    if (!currentDisplay) {
      return [
        { current: '?', surrounding: [] },
        { current: '?', surrounding: [] },
        { current: '?', surrounding: [] },
      ]
    }
    const number = String(currentDisplay.number).padStart(3, '0')
    const digits = number.slice(-3).split('')
    return digits.map((d) => {
      const surrounding = []
      const center = parseInt(d, 10)
      for (let offset = -1; offset <= 1; offset++) {
        const v = (center + offset + 10) % 10
        surrounding.push({ digit: String(v), offset })
      }
      return { current: d, surrounding }
    })
  }, [currentDisplay])

  return (
    <div className="h-48 flex flex-col items-center justify-center gap-2">
      <div className="flex gap-2 p-3 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl shadow-2xl border-2 border-yellow-400">
        {reels.map((reel, reelIdx) => (
          <div
            key={reelIdx}
            className="relative w-14 h-20 overflow-hidden bg-white rounded-md shadow-inner"
          >
            <div className="absolute left-0 right-0 top-0 h-4 bg-gradient-to-b from-gray-300 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute left-0 right-0 bottom-0 h-4 bg-gradient-to-t from-gray-300 to-transparent z-10 pointer-events-none"></div>
            {reel.surrounding.map(({ digit, offset }) => (
              <div
                key={offset}
                className="absolute left-0 right-0 flex items-center justify-center transition-all duration-100"
                style={{
                  top: '50%',
                  transform: `translateY(calc(-50% + ${offset * 32}px))`,
                  opacity: offset === 0 ? 1 : 0.4,
                }}
              >
                <span
                  className={`text-3xl font-black ${
                    offset === 0
                      ? 'bg-gradient-to-b from-orange-500 to-red-600 bg-clip-text text-transparent'
                      : 'text-gray-400'
                  }`}
                >
                  {digit}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
      {currentDisplay && (
        <div className="text-sm font-bold text-gray-800 bg-yellow-100 px-3 py-1 rounded-md shadow border border-yellow-300">
          🎰 {currentDisplay.name}
        </div>
      )}
    </div>
  )
}

export default SlotAnimation
