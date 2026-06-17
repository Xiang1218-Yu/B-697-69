import { ANIMATION_TYPES, ANIMATION_CONFIG } from './animationTypes'

function AnimationSelector({ selectedType, onSelect, disabled = false }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-700 mb-2">
        动画类型
      </label>
      <div className="grid grid-cols-2 gap-2">
        {Object.entries(ANIMATION_CONFIG).map(([type, config]) => (
          <button
            key={type}
            onClick={() => onSelect(type)}
            disabled={disabled}
            className={`p-3 rounded-lg font-semibold transition-all duration-300 text-left ${
              selectedType === type
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30 scale-105'
                : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:shadow-md border border-gray-200'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <div className="flex items-center gap-2">
              <span className="text-xl">{config.icon}</span>
              <div>
                <div className="text-sm font-bold">{config.label}</div>
                <div className={`text-xs ${selectedType === type ? 'text-white/80' : 'text-gray-500'}`}>
                  {config.description}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default AnimationSelector
