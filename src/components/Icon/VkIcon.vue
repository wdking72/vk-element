<script setup lang="ts">
import { computed } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import type { VkIconProps } from './type'
defineOptions({
  name: 'VkIcon',
  inheritAttrs: false,
})
const props = defineProps<VkIconProps>()
const customColor = computed(() => (props.color ? { color: props.color } : {}))
</script>

<template>
  <i
    v-bind="$attrs"
    class="vk-icon"
    :style="customColor"
    :class="{
      [`vk-icon--${props.type}`]: props.type,
    }"
  >
    <font-awesome-icon v-bind="$props" />
  </i>
</template>
