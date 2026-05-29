<script setup lang="ts">
import { ref } from 'vue'
import VkCollapse from '@/components/VkCollapse/VkCollapse.vue'
import VkCollapseItem from '@/components/VkCollapse/VkCollapseItem.vue'

const activeNames = ref(['1'])
</script>
<template>
  <VkCollapse v-model="activeNames" accordion>
    <VkCollapseItem name="1" title="一致性 Consistency">
      与现实生活一致：与现实生活的流程、逻辑保持一致，遵循用户习惯的语言和概念；
    </VkCollapseItem>
    <VkCollapseItem name="2" title="反馈 Feedback">
      控制反馈：通过界面样式和交互动效让用户可以清晰的感知自己的操作；
    </VkCollapseItem>
    <VkCollapseItem name="3" title="效率 Efficiency">
      简化流程：设计简洁直观的操作流程；帮助用户做出决策；
    </VkCollapseItem>
  </VkCollapse>
</template>
