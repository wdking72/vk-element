<script setup lang="ts">
import { ref } from 'vue'
import VkSwitch from '@/components/Switch/VkSwitch.vue'

const checked = ref('right')
</script>
<template>
  <VkSwitch v-model="checked" active-value="right" inactive-value="wrong" />
  <h4>model-value: {{ checked }}</h4>
</template>
