<script setup lang="ts">
import { computed, inject } from 'vue'
import type { VkFormItemProps } from './type'
import { formContextKey } from './type'
import { isNil } from 'lodash-es'
const props = defineProps<VkFormItemProps>()

// 拿到传递在的值
const formContext = inject(formContextKey)

const innerValue = computed(() => {
  const model = formContext?.model
  if (props.prop && model && !isNil(model[props.prop])) {
    return model[props.prop]
  } else {
    return null
  }
})
const itemRules = computed(() => {
  const rules = formContext?.rules
  if (props.prop && rules && !isNil(rules[props.prop])) {
    return rules[props.prop]
  } else {
    return []
  }
})
</script>

<template>
  <div class="vk-form-item">
    <!-- 标签内容区域 -->
    <label class="vk-form-item__label">
      <!-- 作用域插槽，将label传递给插槽内容 -->
      <slot name="label" :label="label">{{ label }}</slot>
    </label>
    <!-- 内容 -->
    <div class="vk-form-item__content">
      <slot></slot>
    </div>
    {{ innerValue }} - {{ itemRules }}
  </div>
</template>
