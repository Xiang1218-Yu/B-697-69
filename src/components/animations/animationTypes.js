export const ANIMATION_TYPES = {
  SCROLL: 'scroll',
  WHEEL: 'wheel',
  SLOT: 'slot',
  DANMAKU: 'danmaku',
}

export const ANIMATION_CONFIG = {
  [ANIMATION_TYPES.SCROLL]: {
    label: '滚动动画',
    icon: '📜',
    description: '经典滚动抽签效果',
    defaultDuration: 3000,
  },
  [ANIMATION_TYPES.WHEEL]: {
    label: '转盘动画',
    icon: '🎡',
    description: '幸运转盘旋转效果',
    defaultDuration: 4000,
  },
  [ANIMATION_TYPES.SLOT]: {
    label: '老虎机动画',
    icon: '🎰',
    description: '老虎机滚动效果',
    defaultDuration: 3500,
  },
  [ANIMATION_TYPES.DANMAKU]: {
    label: '弹幕动画',
    icon: '💬',
    description: '弹幕飞过效果',
    defaultDuration: 2500,
  },
}

export const DURATION_OPTIONS = [
  { label: '快速', value: 2000 },
  { label: '中速', value: 3500 },
  { label: '慢速', value: 5000 },
]
