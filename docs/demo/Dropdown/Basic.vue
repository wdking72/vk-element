<script setup lang="ts">
import VkDropDown from '@/components/DropDown/VkDropDown.vue'
import VkButton from '@/components/Button/VkButton.vue'

const options = [
  { label: '黄金糕', key: '1' },
  { label: '双皮奶', key: '2', disabled: true },
  { label: '蚵仔煎', key: '3', divided: true },
  { label: '龙须面', key: '4' },
]
</script>
<template>
  <VkDropDown :manulOptions="options" placement="bottom">
    <VkButton type="primary">下拉菜单</VkButton>
  </VkDropDown>
</template>
