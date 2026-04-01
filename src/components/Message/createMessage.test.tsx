import { describe, expect, test, vi } from 'vitest'
import { nextTick } from 'vue'
import { createMesssage, clearAll } from './method'

// 获取css属性
const getTopValue = (e: Element) => {
  const styles = window.getComputedStyle(e) // 获取元素的计算样式
  const topValue = styles.getPropertyValue('top') // 20px
  return Number.parseFloat(topValue) // 字符串转成数字
}
// 参考elelment-plus的实现方法 等待动画完成
export const rAF = async () => {
  return new Promise((res) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(async () => {
        res(null)
        await nextTick()
      })
    })
  })
}
describe('createMessage', () => {
  test('调用方法应该创建对应的Message组件', async () => {
    // 创建一个实例
    const instance = createMesssage({ message: 'hello', duration: 0 })

    await rAF()
    console.log('html', document.body.innerHTML)
    expect(document.querySelector('.vk-message')).toBeTruthy()
    instance.destroy()
    await rAF()
    console.log('html2', document.body.innerHTML)
    expect(document.querySelector('.vk-message')).toBeFalsy()
  })
  test('多次调用方法应该创建多个实例', async () => {
    createMesssage({ message: 'hello', duration: 0 })
    createMesssage({ message: 'hello', duration: 0 })

    await rAF()
    expect(document.querySelectorAll('.vk-message')).toHaveLength(2)
    clearAll()
    await rAF()
    expect(document.querySelectorAll('.vk-message')).toHaveLength(0)
  })
  test('创建多个实例应该设置正确的offset', async () => {
    createMesssage({ message: 'hello', duration: 0, offset: 20 })
    createMesssage({ message: 'hello', duration: 0, offset: 40 })
    await rAF()
    const elements = document.querySelectorAll('.vk-message')
    expect(elements).toHaveLength(2)
    // JS-DOM中组件的height都为零
    expect(getTopValue(elements[0] as Element)).toBe(20)
    expect(getTopValue(elements[1] as Element)).toBe(60)
  })
})
