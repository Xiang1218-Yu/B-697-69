import {
  ANIMATION_TYPES,
  ScrollAnimation,
  WheelAnimation,
  SlotMachineAnimation,
  DanmakuAnimation,
} from './animations'

function LotteryAnimation({ type, items, isPlaying, duration, onComplete, finalResult }) {
  if (!items || items.length === 0) {
    return (
      <div className="rounded-xl h-64 bg-gray-100 flex items-center justify-center">
        <p className="text-gray-500 text-sm">暂无数据</p>
      </div>
    )
  }

  const animationProps = {
    items,
    isPlaying,
    duration,
    onComplete,
    finalResult,
  }

  switch (type) {
    case ANIMATION_TYPES.SCROLL:
      return <ScrollAnimation {...animationProps} />
    case ANIMATION_TYPES.WHEEL:
      return <WheelAnimation {...animationProps} />
    case ANIMATION_TYPES.SLOT_MACHINE:
      return <SlotMachineAnimation {...animationProps} />
    case ANIMATION_TYPES.DANMAKU:
      return <DanmakuAnimation {...animationProps} />
    default:
      return <ScrollAnimation {...animationProps} />
  }
}

export default LotteryAnimation
