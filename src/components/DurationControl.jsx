import { DURATION_PRESETS } from './animations'

function DurationControl({ duration, onDurationChange, disabled }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-700 mb-2">
        动画时长
      </label>
      <div className="space-y-2">
        <div className="flex flex-wrap gap-2">
          {DURATION_PRESETS.map(preset => (
            <button
              key={preset.value}
              onClick={() => onDurationChange(preset.value)}
              disabled={disabled}
              className={`px-3 py-1.5 text-xs rounded-lg font-semibold transition-all duration-300 ${
                duration === preset.value
                  ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-md scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-green-50 border border-gray-200'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {preset.label}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-3">
          <input
            type="range"
            min="1000"
            max="10000"
            step="500"
            value={duration}
            onChange={(e) => onDurationChange(Number(e.target.value))}
            disabled={disabled}
            className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-500"
          />
          <span className="text-xs font-medium text-gray-600 w-16 text-right">
            {(duration / 1000).toFixed(1)}秒
          </span>
        </div>
      </div>
    </div>
  )
}

export default DurationControl
