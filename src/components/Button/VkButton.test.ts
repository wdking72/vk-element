import { describe, test, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import VkButton from '@/components/Button/VkButton.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

describe('VkButton', () => {
  ;((test('basic button', () => {
    const wrapper = mount(VkButton, {
      props: {
        type: 'primary',
      },
      slots: {
        default: 'vkbutton',
      },
    })
    // wrapper.html()拿到html字符串， wrapper.classes()拿到类名
    // console.log(wrapper.html())
    expect(wrapper.classes()).toContain('vk-button--primary')
    //expect(wrapper.get('css选择器').text()拿到文本).toBe('vkbutton')
    expect(wrapper.get('.vk-button').text()).toBe('vkbutton')
    wrapper.get('.vk-button').trigger('click') // trigger('click')触发点击事件
    // 在使用trigger触发事件后，需要使用emitted()方法来获取触发的事件列表
    console.log(wrapper.emitted())
    // toHaveProperty测试是否有click事件
    expect(wrapper.emitted()).toHaveProperty('click')
    // 返回的是布尔值
    expect(wrapper.find('button').element.disabled).toBe(false)
  }),
  test('basic button', () => {
    const wrapper = mount(VkButton, {
      props: {
        disabled: true,
      },
      slots: {
        default: 'disabled',
      },
    })
    // wrapper.attributes 拿到元素的Html属性
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.get('.is-disabled').text()).toBe('disabled')
    wrapper.get('.is-disabled').trigger('click') // trigger('click')触发点击事件
    expect(wrapper.find('button').element.disabled).toBeDefined()
    expect(wrapper.emitted()).not.toHaveProperty('click')
  })),
    test('icon', () => {
      const wrapper = mount(VkButton, {
        props: {
          icon: 'arrow-right',
        },
        slots: {
          default: 'icon',
        },
        global: {
          // 使用stubs来模拟引入FontAwesomeIcon组件（在测试环境中组件不会被实际渲染，而是被替换为一个空的div）
          stubs: ['FontAwesomeIcon'],
        },
      })
      console.log(wrapper.html())
      const iconElement = wrapper.findComponent(FontAwesomeIcon)
      expect(iconElement.exists()).toBeTruthy()
      expect(iconElement.attributes('icon')).toBe('arrow-right')
    }))
})
