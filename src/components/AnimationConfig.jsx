import { ANIMATION_LIST, DURATION_PRESETS } from '../constants/animationTypes'

export default function AnimationConfig({
  animationType,
  setAnimationType,
  duration,
  setDuration,
  isDrawing,
  onPreview,
}) {
  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          动画效果
        </label>
        <div className="grid grid-cols-2 gap-2">
          {ANIMATION_LIST.map((anim) => (
            <button
              key={anim.key}
              onClick={() => setAnimationType(anim.key)}
              disabled={isDrawing}
              className={`px-3 py-2.5 text-xs rounded-lg font-semibold transition-all duration-300 button-active ${
                animationType === anim.key
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30 scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:shadow-md border border-gray-200'
              } ${isDrawing ? 'opacity-50 cursor-not-allowed' : ''}`}
              title={anim.description}
            >
              <span className="mr-1">{anim.icon}</span>
              {anim.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          动画时长
        </label>
        <div className="flex flex-wrap gap-2 mb-2">
          {DURATION_PRESETS.map((preset) => (
            <button
              key={preset.value}
              onClick={() => setDuration(preset.value)}
              disabled={isDrawing}
              className={`px-4 py-1.5 text-xs rounded-lg font-semibold transition-all duration-300 button-active ${
                duration === preset.value
                  ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/30 scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-orange-50 hover:to-pink-50 hover:shadow-md border border-gray-200'
              } ${isDrawing ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min="1000"
            max="15000"
            step="500"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            disabled={isDrawing}
            className="flex-1 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
          <span className="text-xs text-gray-600 font-bold min-w-[36px] text-right">
            {(duration / 1000).toFixed(1)}s
          </span>
        </div>
      </div>

      <button
        onClick={onPreview}
        disabled={isDrawing}
        className={`w-full px-4 py-2.5 rounded-lg font-bold text-xs transition-all duration-300 button-active ${
          isDrawing
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:scale-[1.02]'
        }`}
      >
        👁️ 预览动画效果
      </button>
    </div>
  )
}
