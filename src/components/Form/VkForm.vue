<script setup lang="ts">
import { provide, reactive } from 'vue'
import type { ValidateFieldsError } from 'async-validator'
import type {
  FormProps,
  FormContext,
  FormItemContext,
  FormValidateFailure,
  FormInstance,
} from './type'
import { formContextKey } from './type'
const props = defineProps<FormProps>()

const fields: FormItemContext[] = reactive([])
const removeField: FormContext['removeField'] = (field) => {
  fields.splice(fields.indexOf(field), 1)
}
const addField: FormContext['addField'] = (field) => {
  if (field.prop) {
    fields.push(field)
  }
}
// 提供formContextKey，将props传递给子组件
provide(formContextKey, {
  ...props,
  addField,
  removeField,
})

const validate = async () => {
  let validationErrors: ValidateFieldsError = {}
  for (const field of fields) {
    try {
      await field.validate('')
    } catch (e) {
      const error = e as FormValidateFailure
      validationErrors = {
        ...validationErrors,
        ...error.fields,
      }
    }
  }

  // validationErrors 为空，没有错误，校验成功
  if (Object.keys(validationErrors).length === 0) {
    return true
  } else {
    return Promise.reject(validationErrors)
  }
}

const resetFields = (key: string[] = []) => {
  const filterArr =
    key.length > 0 ? fields.filter((field) => key.includes(field.prop)) : fields
  filterArr.forEach((field) => field.resetField())
}
const clearValidate = (key: string[] = []) => {
  const filterArr =
    key.length > 0 ? fields.filter((field) => key.includes(field.prop)) : fields
  filterArr.forEach((field) => field.clearValidate())
}
// 暴露validate方法
defineExpose<FormInstance>({
  validate,
  clearValidate,
  resetFields,
})
</script>

<template>
  <form class="vk-form">
    <slot></slot>
    <button @click.prevent="validate">校验所有</button>
  </form>
</template>
