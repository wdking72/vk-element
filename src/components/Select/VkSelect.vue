<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import type { SelectEmits, SelectProps } from './type'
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
