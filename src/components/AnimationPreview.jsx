import { useEffect, useRef, useState } from 'react'
import AnimationStage from './AnimationStage.jsx'

/**
 * 动画预览
 * 职责：在不执行真实抽签的情况下，按指定动画类型与时长循环展示候选项变化效果
 */
function AnimationPreview({ animationType, duration, items, onClose }) {
  const [display, setDisplay] = useState(null)
  const [running, setRunning] = useState(false)
  const timerRef = useRef(null)
  const startedAtRef = useRef(0)

  useEffect(() => {
    return () => stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const tick = () => {
    if (items.length === 0) return
    setDisplay(items[Math.floor(Math.random() * items.length)])
    const elapsed = Date.now() - startedAtRef.current
    if (elapsed >= duration) {
      setRunning(false)
      return
    }
    // 预览动画使用固定的视觉节奏，与抽签时长解耦
    const interval = Math.max(80, Math.min(220, duration / 25))
    timerRef.current = setTimeout(tick, interval)
  }

  const start = () => {
    if (items.length === 0) return
    stop()
    setRunning(true)
    startedAtRef.current = Date.now()
    tick()
  }

  const stop = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    setRunning(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-5 border border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
            <span className="text-xl">👀</span>
            <span>动画预览</span>
          </h3>
          <button
            onClick={() => {
              stop()
              onClose()
            }}
            className="text-gray-400 hover:text-gray-700 text-lg w-7 h-7 rounded-full hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        <div className="bg-gray-50 rounded-lg p-3 mb-3 border border-gray-200">
          <AnimationStage
            animationType={animationType}
            items={items}
            currentDisplay={display}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <span>时长：<b className="text-purple-600">{(duration / 1000).toFixed(1)}s</b></span>
          <span>状态：{running ? '播放中' : '已停止'}</span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={start}
            disabled={running}
            className={`flex-1 px-4 py-2 rounded-lg font-bold text-sm transition-all button-active ${
              running
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:scale-105'
            }`}
          >
            {running ? '🎬 播放中...' : '▶️ 播放预览'}
          </button>
          <button
            onClick={stop}
            disabled={!running}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition-all button-active ${
              !running
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            ⏹ 停止
          </button>
        </div>
      </div>
    </div>
  )
}

export default AnimationPreview
