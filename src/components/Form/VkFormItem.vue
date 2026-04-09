<script setup lang="ts">
import {
  computed,
  inject,
  reactive,
  provide,
  onMounted,
  onUnmounted,
} from 'vue'
import type {
  VkFormItemProps,
  FormValidateFailure,
  FormItemContext,
  ValidateStatusProp,
  FormItemInstance,
} from './type'
import { formItemContextKey, formContextKey } from './type'
import { isNil } from 'lodash-es'
import Schema from 'async-validator'
const props = defineProps<VkFormItemProps>()
defineOptions({
  name: 'VkFormItem',
})
// 拿到传递在的值
const formContext = inject(formContextKey)

const innerValue = computed(() => {
  const model = formContext?.model
  if (props.prop && model && !isNil(model[props.prop])) {
    return model[props.prop]
  } else {
    return null
  }
})
const itemRules = computed(() => {
  const rules = formContext?.rules
  if (props.prop && rules && !isNil(rules[props.prop])) {
    return rules[props.prop]
  } else {
    return []
  }
})

// 校验功能
// 记录校验状态
const validateStatus: ValidateStatusProp = reactive({
  status: 'init', // 校验状态
  errorMsg: '', // 校验错误信息
  loading: false, // 校验loading状态
})

// 初始值
let initalValue: any = null

// 获取传入的trigger
const getTriggeredRules = (trigger?: string) => {
  const rules = itemRules.value
  if (rules) {
    return rules.filter((rule) => {
      if (!rule.trigger || !trigger) return true
      return rule.trigger && rule.trigger === trigger
    })
  } else {
    return []
  }
}

// 校验函数
const validate = async (trigger?: string) => {
  const modelName = props.prop
  const triggeredRules = getTriggeredRules(trigger)
  if (triggeredRules.length === 0) {
    return true
  }
  if (modelName) {
    const validator = new Schema({
      [modelName]: triggeredRules,
    })
    // 校验loading状态
    validateStatus.loading = true
    return validator
      .validate({ [modelName]: innerValue.value })
      .then(() => {
        validateStatus.status = 'success' // 表示校验成功
      })
      .catch((e: FormValidateFailure) => {
        const { errors } = e
        validateStatus.status = 'error' // 表示校验失败
        validateStatus.errorMsg =
          errors && errors.length > 0 ? errors[0]?.message || '' : ''
        return Promise.reject(e)
      })
      .finally(() => {
        validateStatus.loading = false
      })
  }
}

// 清除验证状态
const clearValidate = () => {
  validateStatus.status = 'init'
  validateStatus.errorMsg = ''
  validateStatus.loading = false
}

const resetField = () => {
  clearValidate()
  const model = formContext?.model
  if (model && props.prop && !isNil(model[props.prop])) {
    model[props.prop] = initalValue
  }
}
const isRequired = computed(() => {
  return itemRules.value?.some((rule) => rule.required)
})
// 传递validate
const context: FormItemContext = {
  prop: props.prop || '', // 传递校验项
  validate,
  resetField,
  clearValidate,
}
provide(formItemContextKey, context)

onMounted(() => {
  if (props.prop) {
    formContext?.addField(context)
    // 传递初始值
    initalValue = innerValue.value
  }
})
onUnmounted(() => {
  formContext?.removeField(context)
})

defineExpose<FormItemInstance>({
  validateStatus,
  validate,
  resetField,
  clearValidate,
})
</script>

<template>
  <div
    class="vk-form-item"
    :class="{
      'is-error': validateStatus.status === 'error',
      'is-success': validateStatus.status === 'success',
      'is-loading': validateStatus.loading,
      'is-required': isRequired,
    }"
  >
    <!-- 标签内容区域 -->
    <label class="vk-form-item__label">
      <!-- 作用域插槽，将label传递给插槽内容 -->
      <slot name="label" :label="label">{{ label }}</slot>
    </label>
    <!-- 内容 -->
    <div class="vk-form-item__content">
      <slot :validate="validate"></slot>
      <!-- 错误信息展示 -->
      <div
        class="vk-form-item__error-msg"
        v-if="validateStatus.status === 'error'"
      >
        {{ validateStatus.errorMsg }}
      </div>
    </div>
  </div>
</template>
