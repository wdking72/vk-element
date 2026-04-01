import { describe, test, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import VkTooltip from './VkTooltip.vue'
const onVisibleChange = vi.fn()
describe('VkTooltip', () => {
  beforeEach(() => {
    vi.useFakeTimers() // 模拟定时器效果
  })
  test('basic tooltip', async () => {
    const wrapper = mount(
      () => (
        <VkTooltip
          trigger="click"
          content="hello"
          onVisible-change={onVisibleChange}
        >
          <button class="tooltip">tooltip</button>
        </VkTooltip>
      ),
      {
        attachTo: document.body,
      },
    )
    // 静态测试
    const testArea = wrapper.find('.tooltip')
    expect(testArea.exists()).toBeTruthy()
    expect(wrapper.find('.vk-tooltip__popper').exists()).toBeFalsy()
    // 测试点击行为
    testArea.trigger('click')
    await vi.runAllTimers() // 等待定时器执行
    expect(wrapper.find('.vk-tooltip__popper').exists()).toBeTruthy()
    expect(onVisibleChange).toHaveBeenCalledWith(true)
    expect(wrapper.find('.vk-tooltip__popper').text()).toBe('hello')
  })
})
