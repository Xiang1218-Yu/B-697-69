import { useMemo } from 'react'

/**
 * 滚动动画
 * 职责：以垂直滚动列表的形式展示候选项，居中高亮当前项
 */
function ScrollAnimation({ items, currentDisplay }) {
  const surrounding = useMemo(() => {
    if (!currentDisplay || items.length === 0) return []
    const idx = items.findIndex((i) => i.id === currentDisplay.id)
    if (idx < 0) return []
    const list = []
    for (let offset = -2; offset <= 2; offset++) {
      const realIdx = (idx + offset + items.length) % items.length
      list.push({ item: items[realIdx], offset })
    }
    return list
  }, [items, currentDisplay])

  if (!currentDisplay) {
    return (
      <div className="h-48 flex items-center justify-center text-gray-400 text-sm">
        准备就绪
      </div>
    )
  }

  return (
    <div className="relative h-48 overflow-hidden flex items-center justify-center">
      <div className="absolute left-0 right-0 top-0 h-12 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none"></div>
      <div className="absolute left-0 right-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none"></div>
      {surrounding.map(({ item, offset }) => (
        <div
          key={`${item.id}-${offset}`}
          className="absolute w-full text-center transition-all duration-100 ease-linear"
          style={{
            transform: `translateY(${offset * 48}px) scale(${offset === 0 ? 1.15 : 0.85})`,
            opacity: 1 - Math.abs(offset) * 0.35,
          }}
        >
          <div
            className={`inline-block px-5 py-2 rounded-lg ${
              offset === 0
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xl'
                : 'bg-white/70 text-gray-600 border border-gray-200'
            }`}
          >
            <span className="text-lg font-bold mr-2">{item.number}</span>
            <span className="text-sm">{item.name}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ScrollAnimation
