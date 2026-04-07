<script setup lang="ts">
import VkForm from './VkForm.vue'
import VkFormItem from './VkFormItem.vue'
import VkInput from '../Input/VkInput.vue'
import VkButton from '../Button/VkButton.vue'
</script>

<template>
  <div>
    <VkForm>
      <VkFormItem label="用户名">
        <VkInput />
      </VkFormItem>
      <VkFormItem label="密码">
        <VkInput type="password" />
      </VkFormItem>
      <div>
        <VkButton type="primary">登录</VkButton>
        <VkButton>重置</VkButton>
      </div>
    </VkForm>
  </div>
</template>
