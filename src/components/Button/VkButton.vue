<script setup lang="ts">
import type { ButtonProps } from './types'
import { ref } from 'vue'
import VkIcon from '../Icon/VkIcon.vue'
const _ref = ref<HTMLButtonElement>()

defineOptions({
  name: 'VkButton',
})
// 定义默认值
withDefaults(defineProps<ButtonProps>(), {
  nativeType: 'button',
})
defineExpose({
  ref: _ref,
})
</script>
<template>
  <button
    ref="_ref"
    class="vk-button"
    :type="nativeType"
    :autofocus="autofocus"
    :class="{
      [`vk-button--${type}`]: type,
      [`vk-button--${size}`]: size,
      'is-plain': plain,
      'is-round': round,
      'is-circle': circle,
      'is-disabled': disabled,
      'is-loading': loading,
    }"
    :disabled="disabled || loading"
  >
    <vk-icon icon="spinner" v-if="loading" spin></vk-icon>
    <vk-icon :icon="icon" v-if="icon"></vk-icon>
    <span v-if="$slots.default"><slot></slot></span>
  </button>
</template>
