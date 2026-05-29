<script setup lang="ts">
import VkButton from '@/components/Button/VkButton.vue'
import { createMesssage } from '@/components/Message/method'
</script>
<template>
  <VkButton @click="createMesssage({ message: '这是一条消息', type: 'info' })">信息</VkButton>
  <VkButton @click="createMesssage({ message: '这是一条成功消息', type: 'success' })">成功</VkButton>
  <VkButton @click="createMesssage({ message: '这是一条警告消息', type: 'warning' })">警告</VkButton>
  <VkButton @click="createMesssage({ message: '这是一条错误消息', type: 'error' })">错误</VkButton>
</template>
