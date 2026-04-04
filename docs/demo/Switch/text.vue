<script setup lang="ts">
import { ref } from 'vue'
import VkSwitch from '@/components/Switch/VkSwitch.vue'

const checked = ref(false)
</script>
<template>
  <VkSwitch v-model="checked" active-text="开启" inactive-text="关闭" />
</template>
