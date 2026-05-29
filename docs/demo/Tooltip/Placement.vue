<script setup lang="ts">
import VkTooltip from '@/components/Tooltip/VkTooltip.vue'
import VkButton from '@/components/Button/VkButton.vue'
</script>
<template>
  <VkTooltip content="Top Left 提示文字" placement="top-start">
    <VkButton>上左</VkButton>
  </VkTooltip>
  <VkTooltip content="Top Right 提示文字" placement="top-end">
    <VkButton>上右</VkButton>
  </VkTooltip>
  <VkTooltip content="Bottom Left 提示文字" placement="bottom-start">
    <VkButton>下左</VkButton>
  </VkTooltip>
  <VkTooltip content="Bottom Right 提示文字" placement="bottom-end">
    <VkButton>下右</VkButton>
  </VkTooltip>
</template>
