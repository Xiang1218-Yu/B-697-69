import ScrollAnimation from './ScrollAnimation.jsx'
import WheelAnimation from './WheelAnimation.jsx'
import SlotAnimation from './SlotAnimation.jsx'
import DanmakuAnimation from './DanmakuAnimation.jsx'

/**
 * 动画注册表
 * 职责：维护所有可选动画的元数据与组件映射，便于扩展新的动画类型
 */
export const ANIMATION_TYPES = [
  {
    key: 'scroll',
    label: '滚动',
    icon: '📜',
    description: '垂直滚动列表，居中聚焦',
    component: ScrollAnimation,
  },
  {
    key: 'wheel',
    label: '转盘',
    icon: '🎡',
    description: '幸运大转盘，扇形高亮',
    component: WheelAnimation,
  },
  {
    key: 'slot',
    label: '老虎机',
    icon: '🎰',
    description: '三栏数字滚轮，赌场风格',
    component: SlotAnimation,
  },
  {
    key: 'danmaku',
    label: '弹幕',
    icon: '💬',
    description: '弹幕飞行，居中聚焦',
    component: DanmakuAnimation,
  },
]

export const getAnimationByKey = (key) =>
  ANIMATION_TYPES.find((t) => t.key === key) || ANIMATION_TYPES[0]
