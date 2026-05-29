<script setup lang="ts">
import VkTooltip from '@/components/Tooltip/VkTooltip.vue'
import VkButton from '@/components/Button/VkButton.vue'
</script>
<template>
  <VkTooltip content="点击触发提示" trigger="click">
    <VkButton>点击触发</VkButton>
  </VkTooltip>
</template>
