import { describe, test, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import VkCollapse from '@/components/VkCollapse/VkCollapse.vue'
import VkCollapseItem from '@/components/VkCollapse/VkCollapseItem.vue'
describe('VkCollapse', () => {
  test('basic collapse', async () => {
    const onChange = vi.fn() // 模拟事件
    const wraper = mount(
      () => (
        <VkCollapse modelValue={['a']} onChange={onChange}>
          <VkCollapseItem name="a" title="TitleA">
            contentA
          </VkCollapseItem>
          <VkCollapseItem name="b" title="TitleB">
            contentB
          </VkCollapseItem>
          <VkCollapseItem name="c" title="TitleC" disabled>
            contentC
          </VkCollapseItem>
        </VkCollapse>
      ),
      {
        global: {
          stubs: ['icon'],
        },
        attachTo: document.body,
      },
    )
    // 数量
    const header = wraper.findAll('.vk-collapse-item__header')
    const content = wraper.findAll('.vk-collapse-item__content__wrapper')
    expect(header.length).toBe(3)
    expect(content.length).toBe(3)
    // 内容
    const firstContent = content[0]
    const secondContent = content[1]
    const thirdContent = content[2]
    expect(firstContent?.isVisible()).toBeTruthy()
    expect(secondContent?.isVisible()).toBeFalsy()
    expect(thirdContent?.isVisible()).toBeFalsy()
    // 行为
    const firstHeader = header[0]
    await firstHeader?.trigger('click')
    console.log(firstContent?.html())
    expect(firstContent?.isVisible()).toBeFalsy()
    expect(onChange).toHaveBeenCalledWith([])
    const secondHeader = header[1]
    await secondHeader?.trigger('click')
    expect(secondContent?.isVisible()).toBeTruthy()
    expect(onChange).toHaveBeenLastCalledWith(['b']) // 最后一次调用的参数
    // disabled
    const thirdHeader = header[2]
    await thirdHeader?.trigger('click')
    expect(thirdContent?.isVisible()).toBeFalsy()
  })
})
