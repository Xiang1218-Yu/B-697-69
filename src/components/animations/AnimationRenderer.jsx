import { ANIMATION_TYPES } from './animationTypes'
import ScrollAnimation from './ScrollAnimation'
import WheelAnimation from './WheelAnimation'
import SlotAnimation from './SlotAnimation'
import DanmakuAnimation from './DanmakuAnimation'

function AnimationRenderer({ type, ...props }) {
  switch (type) {
    case ANIMATION_TYPES.SCROLL:
      return <ScrollAnimation {...props} />
    case ANIMATION_TYPES.WHEEL:
      return <WheelAnimation {...props} />
    case ANIMATION_TYPES.SLOT:
      return <SlotAnimation {...props} />
    case ANIMATION_TYPES.DANMAKU:
      return <DanmakuAnimation {...props} />
    default:
      return <ScrollAnimation {...props} />
  }
}

export default AnimationRenderer
