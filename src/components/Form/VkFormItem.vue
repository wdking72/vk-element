<script setup lang="ts">
import type { VkFormItemProps } from './type'
defineProps<VkFormItemProps>()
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
  </div>
</template>
