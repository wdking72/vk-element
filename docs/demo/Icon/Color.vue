<script setup lang="ts">
import VkIcon from '@/components/Icon/VkIcon.vue'
</script>
<template>
  <div class="icon-list">
    <VkIcon icon="house" color="#409eff" />
    <VkIcon icon="user" color="#67c23a" />
    <VkIcon icon="star" color="#e6a23c" />
    <VkIcon icon="trash" color="#f56c6c" />
  </div>
</template>
<style scoped>
.icon-list {
  display: flex;
  gap: 12px;
  font-size: 24px;
}
</style>
