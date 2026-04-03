<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { InputEmits, InputProps } from './type'
import VkIcon from '../Icon/VkIcon.vue'
const props = withDefaults(defineProps<InputProps>(), {
  type: 'text', // 初始输入框类型
})
const emits = defineEmits<InputEmits>()

const isFocused = ref(false) // 用来指示是否获得焦点
const showCase = computed(
  () =>
    props.clearable && isFocused.value && !props.disabled && !!innerValue.value,
)
// 处理是否获得焦点
const handleFocus = () => {
  isFocused.value = true
}
const handleBlur = () => {
  isFocused.value = false
}
// 处理一键清空
const clear = () => {
  innerValue.value = ''
  emits('update:modelValue', '')
}

const handleInput = () => {
  emits('update:modelValue', innerValue.value)
}
// 内部变量
const innerValue = ref(props.modelValue)
// 异步更新内部变量
watch(
  () => props.modelValue,
  (newVal) => {
    innerValue.value = newVal
  },
)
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
          v-model="innerValue"
          class="vk-input__inner"
          :type="type"
          :disabled="disabled"
          @input="handleInput"
          @focus="handleFocus"
          @blur="handleBlur"
        />
        <!-- suffix -->
        <span v-if="$slots.suffix || showCase" class="vk-input__suffix">
          <!-- suffix slot -->
          <slot name="suffix"></slot>
          <vk-icon
            v-if="showCase"
            icon="xMark"
            class="vk-input__clear"
            @click="clear"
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
        v-model="innerValue"
        type="textarea"
        class="vk-textarea__wrapper"
        :disabled="disabled"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
      />
    </template>
  </div>
</template>
