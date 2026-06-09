import { DURATION_OPTIONS } from './animationTypes'

function DurationController({ duration, setDuration, useCustomDuration, setUseCustomDuration, customDuration, setCustomDuration, disabled = false }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-700 mb-2">
        动画时长
      </label>
      <div className="space-y-2">
        <div className="flex flex-wrap gap-2">
          {DURATION_OPTIONS.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                setDuration(option.value)
                setUseCustomDuration(false)
              }}
              disabled={disabled}
              className={`px-3 py-1.5 text-xs rounded-lg font-semibold transition-all duration-300 ${
                !useCustomDuration && duration === option.value
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30 scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:shadow-md border border-gray-200'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {option.label}
              <span className="ml-1 opacity-75">({option.value / 1000}s)</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="customDuration"
            checked={useCustomDuration}
            onChange={(e) => setUseCustomDuration(e.target.checked)}
            disabled={disabled}
            className="w-3 h-3 text-primary-600 rounded focus:ring-primary-500"
          />
          <label htmlFor="customDuration" className="text-xs text-gray-700">
            自定义时长
          </label>
          {useCustomDuration && (
            <div className="flex items-center gap-1">
              <input
                type="number"
                min="500"
                max="10000"
                step="100"
                value={customDuration}
                onChange={(e) => setCustomDuration(Number(e.target.value))}
                disabled={disabled}
                className="w-20 px-2 py-1 text-xs border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <span className="text-xs text-gray-500">毫秒</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DurationController
