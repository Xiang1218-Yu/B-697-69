import { ANIMATION_TYPES, ANIMATION_CONFIG } from './animations'

function AnimationSelector({ selectedType, onSelect, disabled }) {
  const types = Object.values(ANIMATION_TYPES)

  return (
    <div>
      <label className="block text-xs font-medium text-gray-700 mb-2">
        动画效果
      </label>
      <div className="grid grid-cols-2 gap-2">
        {types.map(type => {
          const config = ANIMATION_CONFIG[type]
          const isSelected = selectedType === type
          
          return (
            <button
              key={type}
              onClick={() => onSelect(type)}
              disabled={disabled}
              className={`relative p-2.5 rounded-lg text-left transition-all duration-300 ${
                isSelected
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30 scale-[1.02]'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200 hover:border-blue-300'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{config.icon}</span>
                <div>
                  <div className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-gray-800'}`}>
                    {config.name}
                  </div>
                  <div className={`text-[10px] ${isSelected ? 'text-white/80' : 'text-gray-500'}`}>
                    {config.description}
                  </div>
                </div>
              </div>
              {isSelected && (
                <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-xs">✓</span>
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default AnimationSelector
