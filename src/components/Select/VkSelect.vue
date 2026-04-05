<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import type { SelectEmits, SelectProps } from './type'
defineOptions({
  name: 'VkSelect',
})
const props = defineProps<SelectProps>()
const emits = defineEmits<SelectEmits>()
</script>

<template>
  <div class="vk-select"></div>
</template>
