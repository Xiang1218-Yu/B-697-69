import { useState, useEffect, useRef } from 'react'
import { ANIMATION_LIST, PREVIEW_DATA } from '../constants/animationTypes'
import ScrollAnimation from './animations/ScrollAnimation'
import WheelAnimation from './animations/WheelAnimation'
import SlotMachineAnimation from './animations/SlotMachineAnimation'
import DanmakuAnimation from './animations/DanmakuAnimation'

export default function AnimationPreview({ animationType, duration, onClose }) {
  const [isDrawing, setIsDrawing] = useState(false)
  const [targetResults, setTargetResults] = useState([])
  const hasStartedRef = useRef(false)

  useEffect(() => {
    if (!hasStartedRef.current) {
      hasStartedRef.current = true
      startPreview()
    }
  }, [])

  const startPreview = () => {
    const randomIndex = Math.floor(Math.random() * PREVIEW_DATA.length)
    setTargetResults([PREVIEW_DATA[randomIndex]])
    setIsDrawing(true)
  }

  const handleComplete = () => {
    setIsDrawing(false)
  }

  const animationConfig = ANIMATION_LIST.find((a) => a.key === animationType)

  const renderAnimation = () => {
    const props = {
      items: PREVIEW_DATA,
      targetResults,
      duration,
      isDrawing,
      onComplete: handleComplete,
    }

    switch (animationType) {
      case 'wheel':
        return <WheelAnimation {...props} />
      case 'slotMachine':
        return <SlotMachineAnimation {...props} />
      case 'danmaku':
        return <DanmakuAnimation {...props} />
      default:
        return <ScrollAnimation {...props} />
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl p-6 w-[90vw] max-w-lg animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <span>{animationConfig.icon}</span>
            <span>{animationConfig.name}动画预览</span>
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700 transition-all"
          >
            ✕
          </button>
        </div>

        <div className="h-72 bg-gradient-to-br from-blue-50 via-indigo-50 to-orange-50 rounded-xl overflow-hidden relative border border-gray-100">
          {renderAnimation()}
        </div>

        <div className="mt-4 flex justify-center gap-3">
          <button
            onClick={startPreview}
            disabled={isDrawing}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 button-active ${
              isDrawing
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl hover:scale-105'
            }`}
          >
            🔄 重新预览
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-bold text-sm hover:bg-gray-200 transition-all duration-300 button-active"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  )
}
