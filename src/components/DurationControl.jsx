/**
 * 动画时长控制器
 * 职责：以滑块和输入框的形式调整抽签动画的总时长（毫秒）
 */
function DurationControl({ value, onChange, disabled, min = 1000, max = 10000, step = 500 }) {
  const handleSlider = (e) => onChange(Number(e.target.value))
  const handleInput = (e) => {
    const v = Number(e.target.value)
    if (Number.isNaN(v)) return
    onChange(Math.max(min, Math.min(max, v)))
  }
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleSlider}
          disabled={disabled}
          className="flex-1 accent-purple-600 disabled:opacity-50"
        />
        <div className="flex items-center gap-1 flex-shrink-0">
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={handleInput}
            disabled={disabled}
            className="w-20 px-2 py-1 text-xs border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          <span className="text-xs text-gray-500">ms</span>
        </div>
      </div>
      <div className="flex justify-between text-[10px] text-gray-400 px-1">
        <span>{(min / 1000).toFixed(1)}s</span>
        <span className="text-purple-600 font-bold">{(value / 1000).toFixed(1)}s</span>
        <span>{(max / 1000).toFixed(1)}s</span>
      </div>
    </div>
  )
}

export default DurationControl
