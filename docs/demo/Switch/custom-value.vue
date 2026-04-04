<script setup lang="ts">
import { ref } from 'vue'
import VkSwitch from '@/components/Switch/VkSwitch.vue'

const checked = ref('right')
</script>
<template>
  <VkSwitch v-model="checked" activeValue="right" inactiveValue="wrong" />
  <h4>model-value: {{ checked }}</h4>
</template>
