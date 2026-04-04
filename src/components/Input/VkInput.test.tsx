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
    // setValue会触发Input的input事件， 以及change事件
    await input.setValue('update')
    expect(wrapper.props('modelValue')).toBe('update')
    expect(input.element.value).toBe('update')

    console.log(wrapper.emitted())
    expect(wrapper.emitted()).toHaveProperty('input')
    expect(wrapper.emitted()).toHaveProperty('change')
    const inputEvent = wrapper.emitted('input')
    const changeEvent = wrapper.emitted('change')
    expect(inputEvent![0]).toEqual(['update'])
    expect(changeEvent![0]).toEqual(['update'])
    // v-model 异步更新
    await wrapper.setProps({ modelValue: 'prop update' })
    expect(input.element.value).toBe('prop update')
  })
  it('支持点击清空Input', async () => {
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
    expect(wrapper.emitted()).toHaveProperty('focus')

    // 应该出现Icon
    expect(wrapper.find('.vk-input__clear').exists()).toBeTruthy()
    // 点击Icon
    await wrapper.find('.vk-input__clear').trigger('click')
    // 应该清空Input
    // expect(wrapper.props('modelValue')).toBe('')
    expect(input.element.value).toBe('')
    // 清空Input不仅触发clear， 还会触发Input和change
    expect(wrapper.emitted()).toHaveProperty('clear')
    expect(wrapper.emitted()).toHaveProperty('input')
    expect(wrapper.emitted()).toHaveProperty('change')
    const inputEvent = wrapper.emitted('input')
    const changeEvent = wrapper.emitted('change')
    expect(inputEvent![0]).toEqual([''])
    expect(changeEvent![0]).toEqual([''])
    // blur
    await input.trigger('blur')
    expect(wrapper.emitted()).toHaveProperty('blur')
  })
  it('支持切换密码显示', async () => {
    const wrapper = mount(VkInput, {
      props: {
        type: 'text',
        showPassword: true,
        modelValue: '',
      },
      global: {
        stubs: ['VkIcon'],
      },
    })
    // 当输入框为空时， 不显示图标
    expect(wrapper.find('.vk-input__password').exists()).toBeFalsy()
    const input = wrapper.get('input')
    expect(input.element.type).toBe('password')
    // 出现Icon区域， 并且Icon 为特点的图标
    await input.setValue('123')
    const eyeIcon = wrapper.find('.vk-input__password')
    expect(eyeIcon.exists()).toBeTruthy() // 出现图标
    expect(eyeIcon.attributes('icon')).toBe('eye-slash') // 闭眼图标
    // 点击值切换Input类型， 更换Icon图标
    await eyeIcon.trigger('click')
    expect(wrapper.get('input').element.type).toBe('text')
    expect(wrapper.find('.vk-input__password').attributes('icon')).toBe('eye') // 开眼图标
  })
})
