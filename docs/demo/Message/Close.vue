<script setup lang="ts">
import VkButton from '@/components/Button/VkButton.vue'
import { createMesssage } from '@/components/Message/method'
</script>
<template>
  <VkButton @click="createMesssage({ message: '可关闭的消息', showClose: true })">可关闭</VkButton>
  <VkButton @click="createMesssage({ message: '持久化消息，不会自动关闭', duration: 0 })">持久化</VkButton>
</template>
