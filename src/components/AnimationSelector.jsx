import { ANIMATION_TYPES } from '../animations/index.js'

/**
 * 动画类型选择器
 * 职责：提供 UI 让用户选择当前使用的抽签动画类型
 */
function AnimationSelector({ value, onChange, disabled }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
      {ANIMATION_TYPES.map((t) => {
        const active = value === t.key
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            disabled={disabled}
            title={t.description}
            className={`px-3 py-2 text-xs rounded-lg font-semibold transition-all duration-300 button-active flex items-center justify-center gap-1 ${
              active
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50 scale-105'
                : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:shadow-md border border-gray-200'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <span>{t.icon}</span>
            <span>{t.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export default AnimationSelector
