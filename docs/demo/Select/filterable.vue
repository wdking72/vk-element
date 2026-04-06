<script setup lang="ts">
import { ref } from 'vue'
import VkSelect from '@/components/Select/VkSelect.vue'
const value = ref('')
const options = ref([
  {
    lable: 'acb',
    value: '1',
  },
  {
    lable: 'cvbm',
    value: '2',
  },
  {
    lable: 'sinbi',
    value: '3',
    disabled: true,
  },
  {
    lable: 'sii',
    value: '4',
  },
  {
    lable: 'si',
    value: '5',
  },
])
</script>
<template>
  <VkSelect
    v-model="value"
    :options="options"
    placeholder="可以过滤的选择器"
    filterable
  />
</template>
