<script setup lang="ts">
import type { Ref } from 'vue'
import { inject } from 'vue'
import { ref, watch, computed, useAttrs, nextTick } from 'vue'
import type { InputEmits, InputProps } from './type'
import VkIcon from '../Icon/VkIcon.vue'
import { formItemContextKey } from '../Form/type'

defineOptions({
  name: 'VkInput',
})
const formItemContext = inject(formItemContextKey)
const runValidation = (trigger?: string) => {
  formItemContext?.validate(trigger).catch((e) => {
    console.log('校验失败', e.errors)
  })
}

defineOptions({
  inheritAttrs: false, // 不继承父组件的属性
})
const props = withDefaults(defineProps<InputProps>(), {
  type: 'text', // 初始输入框类型
  autocomplete: 'off',
})
const emits = defineEmits<InputEmits>()
const attrs = useAttrs() // 获取父组件的属性
const inputRef = ref() as Ref<HTMLInputElement>
// 内部变量
const innerValue = ref(props.modelValue)
// 异步更新内部变量
watch(
  () => props.modelValue,
  (newVal) => {
    innerValue.value = newVal
  },
)
const passwordVisible = ref(false) // 密码是否可见
const isFocused = ref(false) // 用来指示是否获得焦点
const showCase = computed(
  () =>
    props.clearable && isFocused.value && !props.disabled && !!innerValue.value,
)

// 处理一键清空
const clear = () => {
  innerValue.value = ''
  emits('update:modelValue', '')
  emits('clear')
  emits('input', '')
  emits('change', '')
}
const keepFocus = async () => {
  await nextTick()
  inputRef.value.focus()
}
const handleInput = () => {
  emits('update:modelValue', innerValue.value)
  emits('input', innerValue.value)
  runValidation('input')
}
const handleChange = () => {
  emits('change', innerValue.value)
  runValidation('change')
}
// 处理是否获得焦点
const handleFocus = (e: FocusEvent) => {
  isFocused.value = true
  emits('focus', e)
}
const handleBlur = (e: FocusEvent) => {
  isFocused.value = false
  emits('blur', e)
  runValidation('blur')
}
const NOOP = () => {} // 空函数，给阻止默认行为占位

// 显示密码的图标
const showPasswordArea = computed(
  () => !props.disabled && !!innerValue.value && props.showPassword,
)
const togglePasswordVisible = () => {
  passwordVisible.value = !passwordVisible.value
}
// 将inputRef暴露给父组件使用
defineExpose({
  ref: inputRef,
})
</script>

<template>
  <!-- $slots 可以获取到插槽的内容 -->
  <div
    class="vk-input"
    :class="{
      [`vk-input--${size}`]: size,
      [`vk-input--${type}`]: type,
      'is-disabled': disabled,
      'is-prepend': $slots.prepend,
      'is-append': $slots.append,
      'is-prefix': $slots.prefix,
      'is-suffix': $slots.suffix,
      'is-focused': isFocused,
    }"
  >
    <template v-if="type !== 'textarea'">
      <!-- prepand -->
      <div v-if="$slots.prepend" class="vk-input__prepend">
        <!-- prepend slot -->
        <slot name="prepend"></slot>
      </div>
      <div class="vk-input__wrapper">
        <!-- prefix -->
        <span v-if="$slots.prefix" class="vk-input__prefix">
          <!-- prefix slot -->
          <slot name="prefix"></slot>
        </span>
        <input
          ref="inputRef"
          v-bind="attrs"
          v-model="innerValue"
          class="vk-input__inner"
          :type="showPassword ? (passwordVisible ? 'text' : 'password') : type"
          :disabled="disabled"
          @input="handleInput"
          @focus="handleFocus"
          @blur="handleBlur"
          @change="handleChange"
          :placeholder="placeholder"
          :readonly="readonly"
          :autocomplete="autocomplete"
          :autofocus="autofocus"
          :form="form"
        />
        <!-- suffix -->
        <span
          v-if="$slots.suffix || showCase || showPasswordArea"
          class="vk-input__suffix"
          @click="keepFocus"
        >
          <!-- suffix slot -->
          <slot name="suffix"></slot>
          <vk-icon
            v-if="showCase"
            icon="xmark"
            class="vk-input__clear"
            @click="clear"
            @mousedown.prevent="NOOP"
          />
          <vk-icon
            v-if="showPasswordArea && passwordVisible"
            icon="eye"
            class="vk-input__password"
            @click="togglePasswordVisible"
          />
          <vk-icon
            v-if="showPasswordArea && !passwordVisible"
            icon="eye-slash"
            class="vk-input__password"
            @click="togglePasswordVisible"
          />
        </span>
      </div>
      <!-- append -->
      <div v-if="$slots.append" class="vk-input__append">
        <!-- append slot -->
        <slot name="append"></slot>
      </div>
    </template>
    <!-- textarea -->
    <template v-else>
      <input
        ref="inputRef"
        v-bind="attrs"
        v-model="innerValue"
        type="textarea"
        class="vk-textarea__wrapper"
        :disabled="disabled"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
        @change="handleChange"
        :placeholder="placeholder"
        :readonly="readonly"
        :autocomplete="autocomplete"
        :autofocus="autofocus"
        :form="form"
      />
    </template>
  </div>
</template>
