<script setup lang="ts">
import { ref } from 'vue'
import type { Ref } from 'vue'
import type { TooltipExpose } from '../Tooltip/type'
import RenderVNode from '../common/RenderVNode'
// 导出需要的类型
import type {
  DropdownProps,
  DropdownEmits,
  DropdownInstance,
  manualOption,
} from './type'
import Tooltip from '../Tooltip/VkTooltip.vue'
defineOptions({
  name: 'VkDropDown',
})
// 确定props和发射的事件
const tooltipRef = ref() as Ref<TooltipExpose> // 获取Tooltip实例的引用
const props = withDefaults(defineProps<DropdownProps>(), {
  hideAfterClose: true,
})
// const manulOptions = ref<manualOption[]>([])
const emit = defineEmits<DropdownEmits>()
// 处理可见性改变事件
const visableChange = (value: boolean) => {
  emit('visable-change', value) // 发射事件
}
// 处理点击内容事件
const itemClick = (e: manualOption) => {
  if (e.disabled) return
  // 点击选项后是否关闭下拉菜单
  if (props.hideAfterClose) {
    tooltipRef.value.close()
  }
  emit('select', e.key) // 发射事件
}
// 暴露方法
defineExpose<DropdownInstance>({
  // 方法引用Tooltip实例的方法
  show: () => tooltipRef.value?.open(),
  hide: () => tooltipRef.value?.close(),
})
</script>
<template>
  <div class="vk-dropdown">
    <Tooltip
      :trigger="trigger"
      :placement="placement"
      :popper-options="popperOptions"
      :open-delay="openDelay"
      :close-delay="closeDelay"
      ref="tooltipRef"
      @visible-change="visableChange"
    >
      <slot></slot>
      <template #content>
        <!-- 内容 -->
        <ul class="vk-dropdown__menu">
          <!-- 创建空节点 -->
          <template v-for="item in manulOptions" :key="item.key">
            <li
              v-if="item.disabled"
              role="separator"
              class="divides-placeholeder"
            ></li>
            <li
              class="vk-dropdown__item"
              :class="{
                'is-disabled': item.disabled,
                'is-divided': item.divided,
              }"
              :id="`dropdown-item-${item.key}`"
              @click="($event) => itemClick(item)"
            >
              <RenderVNode :v-node="item.label" />
            </li>
          </template>
        </ul>
      </template>
    </Tooltip>
  </div>
</template>
