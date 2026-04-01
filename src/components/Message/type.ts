import type { VNode, ComponentInternalInstance } from 'vue'
export interface MessageProps {
  message: string | VNode
  duration?: number
  showClose?: boolean
  type?: 'success' | 'error' | 'info' | 'warning'
  onDestory: () => void
  offset?: number
  id: string // 唯一标识
  zIndex: number
  transitionName?: string
}
// omit<传入的属性， 排除的属性> 排除 onDestory 属性
export type CreateMessageProps = Omit<
  MessageProps,
  'onDestory' | 'id' | 'zIndex'
>

export interface MessageContext {
  id: string // 唯一标识
  vnode: VNode // 储存vnode
  props: MessageProps // 储存props
  vm: ComponentInternalInstance // 组件实例，用于获取组件的bottomOffset
  destroy: () => void // 销毁组件的方法
}
