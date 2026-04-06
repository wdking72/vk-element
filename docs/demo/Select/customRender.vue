<script setup lang="ts">
import type { SelectOption } from '@/components/Select/type'
import { ref, h } from 'vue'
import VkSelect from '@/components/Select/VkSelect.vue'
const value = ref('2')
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
const renderLable = (options: SelectOption) => {
  return h('div', { className: 'xyz' }, [
    h('b', options.lable),
    h('span', options.value),
  ])
}
</script>
<template>
  <VkSelect
    v-model="value"
    :options="options"
    placeholder="请选择"
    :render-lable="renderLable"
  />

  {{ value }}
</template>

<style>
.vk-select__menu-item,
.xyz {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}
</style>
