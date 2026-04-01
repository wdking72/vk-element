// 记录相关对应的方法
import { render, h, shallowReactive } from 'vue'
import type { CreateMessageProps, MessageContext } from './type'
import VkMessageConstractor from './VkMessage.vue'
import useZIndex from '../../hooks/useZIndex'
const { nextZIndex } = useZIndex()
let seed = 1 // 用于生id
// 记录所有实例
const instances: MessageContext[] = shallowReactive([])

export const createMesssage = (props: CreateMessageProps) => {
  const id = `vk-message-${seed++}` // 生成唯一标识
  const container = document.createElement('div') // 创建挂载message的节点

  // render(null, container) 可以销毁组件
  const distroy = () => {
    // 从实例数组中移除实例
    const index = instances.findIndex((instance) => instance.id === id)
    if (index === -1) return
    instances.splice(index, 1) // 移除实例
    // 销毁组件的方法
    render(null, container)
  }
  // 添加手动删除 将visible设置为false，组件会自动销毁
  const manulDestory = () => {
    const instance = instances.find((instance) => instance.id === id)
    if (instance) {
      instance.vm.exposed!.visible.value = false
    }
  }
  // 扩展props，添加销毁组件的方法
  const newProps = {
    id,
    ...props,
    onDestory: distroy, // 销毁组件的方法
    zIndex: nextZIndex(), // 默认z-index
  }

  const vNode = h(VkMessageConstractor, newProps)
  render(vNode, container) // render(vNode, 挂载点)
  document.body.appendChild(container.firstElementChild!) //将container的第一个子元素添加到body中（不添加div元素）

  const vm = vNode.component! // 组件内部实例
  // 创建实例
  const instance = {
    id,
    vnode: vNode,
    props: newProps,
    vm,
    destroy: manulDestory,
  }

  instances.push(instance) // 记录实例
  return instance // 返回实例
}
export const getLastInstance = () => {
  return instances.at(-1) // 返回最后一个实例
}
export const getLastBottomOffset = (id: string) => {
  const index = instances.findIndex((instance) => instance.id === id)
  if (index <= 0)
    return 0 //第一项
  else {
    // 前一项的bottomOffset
    const prev = instances[index - 1]
    console.log(prev?.vm)

    return prev?.vm.exposed!.bottomOffset.value
  }
}
// 意见销毁所有实例
export const clearAll = () => {
  instances.forEach((instance) => instance.destroy())
}
