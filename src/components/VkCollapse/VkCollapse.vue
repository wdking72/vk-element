<script setup lang="ts">
import { ref, provide, watch } from 'vue'
import type {
  NameType,
  CollapseContent,
  CollapseProp,
  CollapseItemEmit,
} from './types'
import { collapseContentKey } from './types'

defineOptions({
  name: 'VkCollapse',
})
const props = defineProps<CollapseProp>()
const emit = defineEmits<CollapseItemEmit>()

const activeNames = ref<NameType[]>(props.modelValue)
watch(
  () => props.modelValue,
  () => {
    activeNames.value = props.modelValue
  },
)
if (props.accordion && activeNames.value.length > 1) {
  console.error(' activeNames.value只能有一项')
}
const handelClick = (item: NameType) => {
  if (props.accordion) {
    activeNames.value = [activeNames.value[0] === item ? '' : item]
  } else {
    const index = activeNames.value.indexOf(item)
    if (index !== -1) {
      // 如果存在就删除
      activeNames.value.splice(index, 1)
    } else {
      // 如果不存在就添加
      activeNames.value.push(item)
    }
  }
  emit('update:modelValue', activeNames.value)
  emit('change', activeNames.value)
}

provide<CollapseContent>(collapseContentKey, {
  activeNames,
  handelClick,
})
</script>
<template>
  <div class="vk-collapse">
    <slot></slot>
  </div>
</template>
