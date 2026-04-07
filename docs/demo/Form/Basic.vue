<script setup lang="ts">
import VkForm from '@/components/Form/VkForm.vue'
import VkFormItem from '@/components/Form/VkFormItem.vue'
import VkInput from '@/components/Input/VkInput.vue'
import VkButton from '@/components/Button/VkButton.vue'
</script>

<template>
  <div>
    <VkForm>
      <VkFormItem label="用户名">
        <template #label="{ label }">
          <VkButton>{{ label }}</VkButton>
        </template>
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
