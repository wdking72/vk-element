<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import type { SelectEmits, SelectProps, SelectOption } from './type'
import type { TooltipExpose } from '../Tooltip/type'
import VkInput from '../Input/VkInput.vue'
import VkTooltip from '../Tooltip/VkTooltip.vue'
defineOptions({
  name: 'VkSelect',
})
const props = defineProps<SelectProps>()
const emits = defineEmits<SelectEmits>()
const innerValue = ref()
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
// 如果找到匹配项，将匹配项的label赋值给innerValue
// 如果没有找到匹配项，将空字符串赋值给innerValue
innerValue.value = initalOption ? initalOption.lable : ''
// 点击选项的行为
const itemSelect = (e: SelectOption) => {
  if (e.disabled) return // 禁用状态下不处理
  // 点击选项后，将选项的value赋值给modelValue
  innerValue.value = e.lable // 更新innerValue
  emits('update:modelValue', e.value)
  // 触发change事件
  emits('change', e.value)
  // 关闭下拉菜单
  controlDropdown(false)
}
</script>

<template>
  <div
    class="vk-select"
    :class="{ 'is-disabled': disabled }"
    @click="toggleDropdown"
  >
    <VkTooltip ref="tooltipRef" placement="bottom" manual>
      <VkInput
        v-model="innerValue"
        :disabled="disabled"
        :placeholder="placeholder"
      />
      <template #content>
        <ul class="vk-select__menu">
          <template v-for="(item, index) in options" :key="index">
            <li
              @click.stop="itemSelect(item)"
              class="vk-select__menu-item"
              :class="{ 'is-disabled': item.disabled }"
              :id="`select-item-${item.value}`"
            >
              {{ item.lable }}
            </li>
          </template>
        </ul>
      </template>
    </VkTooltip>
  </div>
</template>
