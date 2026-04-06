<script setup lang="ts">
import { ref, computed, onMounted, watch, reactive } from 'vue'
import VkIcon from '../Icon/VkIcon.vue'
import type { InputInstance } from '../Input/type'
import type {
  SelectEmits,
  SelectProps,
  SelectOption,
  SelectState,
} from './type'
import type { TooltipExpose } from '../Tooltip/type'
import VkInput from '../Input/VkInput.vue'
import VkTooltip from '../Tooltip/VkTooltip.vue'
import RenderVNode from '../common/RenderVNode'
defineOptions({
  name: 'VkSelect',
})
const props = defineProps<SelectProps>()
const emits = defineEmits<SelectEmits>()
const inputRef = ref<InputInstance>() // 获取input实例
const tooltipRef = ref<TooltipExpose>() // 获取tooltip实例
const isDropDownShow = ref(false) // 下拉菜单是否显示
const controlDropdown = (show: boolean) => {
  if (show) {
    tooltipRef.value?.open() // 打开下拉菜单
  } else {
    tooltipRef.value?.close() // 关闭下拉菜单
  }
  isDropDownShow.value = show // 更新下拉菜单显示状态
  emits('visible-change', show) // 触发下拉菜单显示隐藏时触发
}
// 真正处理下拉菜单显示隐藏
const toggleDropdown = () => {
  if (props.disabled) return // 禁用状态下不处理
  // 切换下拉菜单显示隐藏
  if (isDropDownShow.value) {
    controlDropdown(false)
  } else {
    controlDropdown(true)
  }
}
// 通过传入的modelValue匹配Option
const findOption = (value: string) => {
  const option = props.options.find((option) => option.value === value)
  return option ? option : null // 如果找到匹配项，返回匹配项；否则返回null
}
const initalOption = findOption(props.modelValue) // 查找匹配项

// 记录下拉菜单的状态
const states = reactive<SelectState>({
  // 如果找到匹配项，将匹配项的label赋值给inputValue ，否则将空字符串赋值给inputValue
  inputValue: initalOption ? initalOption.lable : '',
  selectOption: initalOption,
  mouseHover: false,
})
// 点击选项的行为
const itemSelect = (e: SelectOption) => {
  if (e.disabled) return // 禁用状态下不处理
  // 点击选项后，将选项的value赋值给modelValue
  states.inputValue = e.lable // 更新inputValue
  states.selectOption = e // 更新selectOption
  emits('update:modelValue', e.value)
  // 触发change事件
  emits('change', e.value)
  // 关闭下拉菜单
  controlDropdown(false)
  inputRef.value?.ref.focus() // 聚焦input框
}
// 下拉菜单的宽度自适应
const popperOptions: any = {
  modifiers: [
    {
      name: 'offset',
      options: {
        offset: [0, 9],
      },
    },
    {
      name: 'sameWidth',
      enabled: true,
      fn: ({ state }: { state: any }) => {
        state.styles.popper.width = `${state.rects.reference.width}px`
      },
      phase: 'beforeWrite',
      requires: ['computeStyles'],
    },
  ],
}
// 一键清空
const showClearIcon = computed(() => {
  // hover状态，props.clearable为true时，显示一键清空图标
  // 必须有选过选项， Input框不能为空字符串
  return (
    states.mouseHover &&
    props.clearable &&
    states.inputValue !== '' &&
    states.selectOption
  )
})
const onClear = () => {
  states.selectOption = null // 清空selectOption
  states.inputValue = '' // 清空inputValue
  emits('update:modelValue', '') // 触发update:modelValue事件
  emits('change', '') // 触发change事件
  emits('clear') // 触发clear事件
}
const NOOP = () => {} // 阻止默认行为blur
onMounted(() => {
  // 初始化时，将下拉菜单显示隐藏状态设置为false
  console.log(props.clearable)
})
</script>

<template>
  <div
    class="vk-select"
    :class="{ 'is-disabled': disabled }"
    @click="toggleDropdown"
    @mouseenter="states.mouseHover = true"
    @mouseleave="states.mouseHover = false"
  >
    <VkTooltip
      :popper-options="popperOptions"
      ref="tooltipRef"
      placement="bottom"
      manual
      @click-outside="controlDropdown(false)"
    >
      <VkInput
        ref="inputRef"
        v-model="states.inputValue"
        :disabled="disabled"
        :placeholder="placeholder"
        readonly
      >
        <template #suffix>
          <VkIcon
            v-if="showClearIcon"
            icon="circle-xmark"
            class="vk-input__clear"
            @mousedown.prevent="NOOP"
            @click="onClear"
          />
          <VkIcon
            v-else
            icon="angle-down"
            class="header-angle"
            :class="{ 'is-active': isDropDownShow }"
          />
        </template>
      </VkInput>
      <template #content>
        <ul class="vk-select__menu">
          <template v-for="(item, index) in options" :key="index">
            <li
              @click.stop="itemSelect(item)"
              class="vk-select__menu-item"
              :class="{
                'is-disabled': item.disabled,
                'is-selected': states.selectOption?.value === item.value,
              }"
              :id="`select-item-${item.value}`"
            >
              <RenderVNode
                :v-node="renderLable ? renderLable(item) : item.lable"
              />
            </li>
          </template>
        </ul>
      </template>
    </VkTooltip>
  </div>
</template>
