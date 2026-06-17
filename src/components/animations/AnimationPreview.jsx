import { useState, useEffect } from 'react'
import AnimationRenderer from './AnimationRenderer'
import { ANIMATION_CONFIG } from './animationTypes'

function AnimationPreview({ animationType, duration }) {
  const [isPreviewing, setIsPreviewing] = useState(false)
  const [previewItems, setPreviewItems] = useState([])

  useEffect(() => {
    const sampleData = []
    for (let i = 1; i <= 20; i++) {
      sampleData.push({
        id: i,
        number: String(i).padStart(3, '0'),
        name: `示例${i}号`,
      })
    }
    setPreviewItems(sampleData)
  }, [])

  useEffect(() => {
    setIsPreviewing(false)
  }, [animationType])

  const handlePreview = () => {
    setIsPreviewing(true)
  }

  const handleComplete = () => {
    setIsPreviewing(false)
  }

  const config = ANIMATION_CONFIG[animationType] || {}

  return (
    <div className="mt-3">
      <div className="flex items-center justify-between mb-2">
        <label className="text-xs font-medium text-gray-700">
          动画预览
        </label>
        <button
          onClick={handlePreview}
          disabled={isPreviewing}
          className={`px-3 py-1 text-xs rounded-lg font-semibold transition-all duration-300 ${
            isPreviewing
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-md hover:shadow-lg hover:scale-105'
          }`}
        >
          {isPreviewing ? '预览中...' : '👁️ 预览效果'}
        </button>
      </div>
      
      {isPreviewing && previewItems.length > 0 && (
        <div className="rounded-lg overflow-hidden border border-gray-200">
          <AnimationRenderer
            type={animationType}
            items={previewItems}
            isPlaying={isPreviewing}
            duration={duration}
            onComplete={handleComplete}
            result={previewItems[Math.floor(Math.random() * previewItems.length)]}
          />
        </div>
      )}
      
      {!isPreviewing && (
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 text-center">
          <div className="text-3xl mb-2">{config.icon || '🎬'}</div>
          <p className="text-xs text-gray-500">
            点击上方按钮预览 <span className="font-medium text-gray-700">{config.label}</span> 动画效果
          </p>
        </div>
      )}
    </div>
  )
}

export default AnimationPreview
