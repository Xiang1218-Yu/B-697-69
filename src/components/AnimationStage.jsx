import { getAnimationByKey } from '../animations/index.js'

/**
 * 动画舞台
 * 职责：根据 animationType 派发到对应的动画组件渲染，
 *       不关心抽签逻辑，仅负责"展示"。
 */
function AnimationStage({ animationType, items, currentDisplay }) {
  const cfg = getAnimationByKey(animationType)
  const Component = cfg.component
  return (
    <div className="w-full">
      <Component items={items} currentDisplay={currentDisplay} />
    </div>
  )
}

export default AnimationStage
