<script setup lang="ts">
import { provide } from 'vue'
import type { FormProps } from './type'
import { formContextKey } from './type'
const props = defineProps<FormProps>()

// 提供formContextKey，将props传递给子组件
provide(formContextKey, props)
</script>

<template>
  <form class="vk-form">
    <slot></slot>
  </form>
</template>
