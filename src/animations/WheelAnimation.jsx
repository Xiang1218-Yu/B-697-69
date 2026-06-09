import { useMemo } from 'react'

/**
 * 转盘动画
 * 职责：将候选项均匀分布在圆盘上，根据当前显示项将指针对应扇区高亮
 */
function WheelAnimation({ items, currentDisplay }) {
  const slices = useMemo(() => {
    if (items.length === 0) return []
    const max = Math.min(items.length, 12)
    return items.slice(0, max)
  }, [items])

  const activeIndex = useMemo(() => {
    if (!currentDisplay) return -1
    return slices.findIndex((i) => i.id === currentDisplay.id)
  }, [slices, currentDisplay])

  const sliceCount = slices.length || 1
  const anglePer = 360 / sliceCount
  // 转盘旋转角度：让活动扇区中心朝上（指针处）
  const rotation = activeIndex >= 0 ? -(activeIndex * anglePer + anglePer / 2) + 90 : 0

  const colors = [
    '#3b82f6', '#8b5cf6', '#ec4899', '#f97316',
    '#eab308', '#10b981', '#06b6d4', '#6366f1',
    '#f43f5e', '#84cc16', '#0ea5e9', '#a855f7',
  ]

  const radius = 90
  const cx = 100
  const cy = 100

  const getSlicePath = (index) => {
    const startAngle = (index * anglePer - 90) * (Math.PI / 180)
    const endAngle = ((index + 1) * anglePer - 90) * (Math.PI / 180)
    const x1 = cx + radius * Math.cos(startAngle)
    const y1 = cy + radius * Math.sin(startAngle)
    const x2 = cx + radius * Math.cos(endAngle)
    const y2 = cy + radius * Math.sin(endAngle)
    const largeArc = anglePer > 180 ? 1 : 0
    return `M${cx},${cy} L${x1},${y1} A${radius},${radius} 0 ${largeArc} 1 ${x2},${y2} Z`
  }

  return (
    <div className="h-48 flex items-center justify-center relative">
      <div className="relative w-44 h-44">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full transition-transform ease-out"
          style={{ transform: `rotate(${rotation}deg)`, transitionDuration: '120ms' }}
        >
          {slices.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <g key={item.id}>
                <path
                  d={getSlicePath(idx)}
                  fill={colors[idx % colors.length]}
                  opacity={isActive ? 1 : 0.55}
                  stroke="white"
                  strokeWidth="1"
                />
                <text
                  x={cx + (radius * 0.65) * Math.cos((idx * anglePer + anglePer / 2 - 90) * Math.PI / 180)}
                  y={cy + (radius * 0.65) * Math.sin((idx * anglePer + anglePer / 2 - 90) * Math.PI / 180)}
                  fill="white"
                  fontSize="10"
                  fontWeight="bold"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  transform={`rotate(${idx * anglePer + anglePer / 2}, ${cx + (radius * 0.65) * Math.cos((idx * anglePer + anglePer / 2 - 90) * Math.PI / 180)}, ${cy + (radius * 0.65) * Math.sin((idx * anglePer + anglePer / 2 - 90) * Math.PI / 180)})`}
                >
                  {item.number}
                </text>
              </g>
            )
          })}
          <circle cx={cx} cy={cy} r="14" fill="white" stroke="#6b7280" strokeWidth="2" />
        </svg>
        {/* 指针 */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1">
          <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-t-[18px] border-l-transparent border-r-transparent border-t-red-500 drop-shadow-lg"></div>
        </div>
      </div>
      {currentDisplay && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-white/90 rounded-md shadow text-xs font-bold text-gray-800">
          {currentDisplay.number} · {currentDisplay.name}
        </div>
      )}
    </div>
  )
}

export default WheelAnimation
