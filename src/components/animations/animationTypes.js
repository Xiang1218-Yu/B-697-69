export const ANIMATION_TYPES = {
  SCROLL: 'scroll',
  WHEEL: 'wheel',
  SLOT_MACHINE: 'slotMachine',
  DANMAKU: 'danmaku',
}

export const ANIMATION_CONFIG = {
  [ANIMATION_TYPES.SCROLL]: {
    name: '滚动',
    icon: '📜',
    description: '传统滚动效果',
  },
  [ANIMATION_TYPES.WHEEL]: {
    name: '转盘',
    icon: '🎡',
    description: '幸运大转盘',
  },
  [ANIMATION_TYPES.SLOT_MACHINE]: {
    name: '老虎机',
    icon: '🎰',
    description: '经典老虎机效果',
  },
  [ANIMATION_TYPES.DANMAKU]: {
    name: '弹幕',
    icon: '💬',
    description: '弹幕飘落效果',
  },
}

export const DURATION_PRESETS = [
  { label: '快速', value: 2000 },
  { label: '中速', value: 4000 },
  { label: '慢速', value: 6000 },
]
