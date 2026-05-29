<script setup lang="ts">
import VkIcon from '@/components/Icon/VkIcon.vue'
</script>
<template>
  <div class="icon-list">
    <VkIcon icon="house" />
    <VkIcon icon="user" type="primary" />
    <VkIcon icon="check" type="success" />
    <VkIcon icon="info-circle" type="info" />
    <VkIcon icon="star" type="warning" />
    <VkIcon icon="trash" type="danger" />
  </div>
</template>
<style scoped>
.icon-list {
  display: flex;
  gap: 12px;
  font-size: 24px;
}
</style>
