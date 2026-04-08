<script setup lang="ts">
import { reactive, ref } from 'vue'
import VkForm from '@/components/Form/VkForm.vue'
import VkFormItem from '@/components/Form/VkFormItem.vue'
import VkInput from '@/components/Input/VkInput.vue'
import VkButton from '@/components/Button/VkButton.vue'

const formRef = ref()
const submit = async () => {
  try {
    await formRef.value?.validate()
    console.log('校验成功')
  } catch (e) {
    console.log('校验失败', e,)
  }
}

const reset = () => {
  formRef.value?.resetFields()
}

const model = reactive({
  email: '231',
  password: '333',
  test: '',
})

const rules = reactive({
  email: [{ type: 'email', required: true, trigger: 'blur' }],
  password: [{ type: 'string', required: true, trigger: 'blur', min: 3, max: 5 }],
  test: [{ type: 'string', required: true, trigger: 'blur', min: 3, max: 5 }],
})
</script>

<template>
  <div>
    <VkForm ref="formRef" :model="model" :rules="rules" >
      <VkFormItem label="邮箱" prop="email">
        <template #label="{ label }">
          <VkButton>{{ label }}</VkButton>
        </template>
        <VkInput v-model="model.email" />
      </VkFormItem>
      <VkFormItem label="密码" prop="password">
        <VkInput v-model="model.password" type="password" />
      </VkFormItem>
      <VkFormItem label="测试" prop="test">
        <template #default="{ validate }">
          <input v-model="model.test" type="text" @blur="() => validate()" >
        </template>
      </VkFormItem>
      <div>
        <VkButton type="primary" @click.prevent="submit">登录</VkButton>
        <VkButton @click.prevent="reset">重置</VkButton>
      </div>
    </VkForm>
  </div>
  <p>
    form value
    <pre>{{ model }}</pre>
  </p>
</template>
