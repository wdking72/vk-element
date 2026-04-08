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
  email: '',
  password: '',
  confirmPassword: '',
})

const rules = reactive({
  email: [{ type: 'email', required: true, trigger: 'blur' }],
  password: [{ type: 'string', required: true, trigger: 'blur', min: 3, max: 5 }],
  confirmPassword: [{ type: 'string', required: true, trigger: 'blur', min: 3, max: 5 },
   {validator: (rule: any, value: string) => value === model.password, message: '两次密码不一致', trigger: 'blur'}], 
})
</script>

<template>
  <div>
    <VkForm ref="formRef" :model="model" :rules="rules" >
      <VkFormItem label="邮箱" prop="email">
        <VkInput v-model="model.email" />
      </VkFormItem>
      <VkFormItem label="密码" prop="password">
        <VkInput v-model="model.password" type="password" />
      </VkFormItem>
      <VkFormItem label="确认密码" prop="confirmPassword">
        <VkInput v-model="model.confirmPassword" type="password" />
      </VkFormItem>
      <div class="button">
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
<style scoped>
.button {
  display: flex;
  justify-content: center;
}
</style>
