import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import VkInput from './VkInput.vue'

describe('VkInput', () => {
  it('基本展示', async () => {
    // 针对动态class， 查看classes是否正确
    // 针对v-if 是否正确的标签以及内容
    // 针对slots， 是否渲染对应的slots内容

    const wrapper = mount(VkInput, {
      props: {
        modelValue: '',
        size: 'small',
        type: 'text',
      },
      slots: {
        prepend: 'prepend',
        prefix: 'prefix',
      },
    })
    // console.log(wrapper.html())
    // classes
    console.log(wrapper.classes())

    expect(wrapper.find('.vk-input__prepend')).toBeTruthy()
    expect(wrapper.find('.vk-input--small')).toBeTruthy()
    // 渲染
    expect(wrapper.find('input').exists()).toBeTruthy()
    expect(wrapper.get('input').attributes('type')).toBe('text')
    // slots
    expect(wrapper.find('.vk-input__prepend').exists()).toBeTruthy()
    expect(wrapper.get('.vk-input__prepend').text()).toBe('prepend')
    expect(wrapper.find('.vk-input__prefix').exists()).toBeTruthy()
    expect(wrapper.get('.vk-input__prefix').text()).toBe('prefix')
    const wrapper2 = mount(VkInput, {
      props: {
        modelValue: '',
        type: 'textarea',
      },
    })
    console.log(wrapper2.html())

    expect(wrapper2.find('.vk-textarea__wrapper').exists()).toBeTruthy()
  })

  it('支持v-model', async () => {
    const wrapper = mount(VkInput, {
      props: {
        type: 'text',
        modelValue: 'test',
        'onUpdate:modelValue': (e: string) =>
          wrapper.setProps({ modelValue: e }),
      },
    })
    // 初始值
    const input = wrapper.get('input')
    // console.log(wrapper.html())
    expect(input.element.value).toBe('test')

    //  更新值
    await input.setValue('update')
    expect(wrapper.props('modelValue')).toBe('update')
    expect(input.element.value).toBe('update')
    // v-model 异步更新
    await wrapper.setProps({ modelValue: 'prop update' })
    expect(input.element.value).toBe('prop update')
  })
  it.only('支持点击清空Input', async () => {
    const wrapper = mount(VkInput, {
      props: {
        type: 'text',
        clearable: true,
        modelValue: 'test',
      },
      global: {
        stubs: ['VkIcon'],
      },
    })
    // 不应该出现Icon
    expect(wrapper.find('.vk-input__clear').exists()).toBeFalsy()
    const input = wrapper.get('input')
    await input.trigger('focus')
    // 应该出现Icon
    expect(wrapper.find('.vk-input__clear').exists()).toBeTruthy()
    // 点击Icon
    await wrapper.find('.vk-input__clear').trigger('click')
    // 应该清空Input
    // expect(wrapper.props('modelValue')).toBe('')
    expect(input.element.value).toBe('')
  })
})
