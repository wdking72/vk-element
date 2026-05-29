<script setup lang="ts">
import VkTooltip from '@/components/Tooltip/VkTooltip.vue'
import VkButton from '@/components/Button/VkButton.vue'
</script>
<template>
  <VkTooltip content="这是一条提示信息" placement="top">
    <VkButton>上边</VkButton>
  </VkTooltip>
  <VkTooltip content="这是一条提示信息" placement="bottom">
    <VkButton>下边</VkButton>
  </VkTooltip>
</template>
