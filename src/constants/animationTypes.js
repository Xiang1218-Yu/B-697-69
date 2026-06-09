export const ANIMATION_TYPES = {
  SCROLL: 'scroll',
  WHEEL: 'wheel',
  SLOT_MACHINE: 'slotMachine',
  DANMAKU: 'danmaku',
}

export const ANIMATION_LIST = [
  { key: ANIMATION_TYPES.SCROLL, name: '滚动', icon: '📜', description: '经典滚动抽签，快速切换候选项' },
  { key: ANIMATION_TYPES.WHEEL, name: '转盘', icon: '🎡', description: '幸运转盘，旋转决定结果' },
  { key: ANIMATION_TYPES.SLOT_MACHINE, name: '老虎机', icon: '🎰', description: '老虎机风格，拉杆揭晓结果' },
  { key: ANIMATION_TYPES.DANMAKU, name: '弹幕', icon: '💬', description: '弹幕飞过，命中即为中奖' },
]

export const DURATION_PRESETS = [
  { label: '3秒', value: 3000 },
  { label: '5秒', value: 5000 },
  { label: '8秒', value: 8000 },
]

export const DEFAULT_DURATION = 5000

export const PREVIEW_DATA = [
  { id: 1, name: '示例A', number: '001' },
  { id: 2, name: '示例B', number: '002' },
  { id: 3, name: '示例C', number: '003' },
  { id: 4, name: '示例D', number: '004' },
  { id: 5, name: '示例E', number: '005' },
  { id: 6, name: '示例F', number: '006' },
  { id: 7, name: '示例G', number: '007' },
  { id: 8, name: '示例H', number: '008' },
]
