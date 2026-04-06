<script setup lang="ts">
import { ref } from 'vue'
import VkSelect from '@/components/Select/VkSelect.vue'
const value = ref('')
const clearable = ref(true)
const options = ref([
  {
    lable: '选项1',
    value: '1',
  },
  {
    lable: '选项2',
    value: '2',
  },
  {
    lable: '选项3',
    value: '3',
    disabled: true,
  },
])
</script>
<template>
  <VkSelect
    :clearable="clearable"
    v-model="value"
    :options="options"
    placeholder="请选择"
  />
  {{ clearable }}
</template>
