<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import type { SwitchEmits, SwitchProps } from './type'

defineOptions({
  name: 'VkSwitch',
  inheritAttrs: false, // 不继承父组件的属性
})
const props = withDefaults(defineProps<SwitchProps>(), {
  activeValue: true,
  inactiveValue: false,
})
const emits = defineEmits<SwitchEmits>()

const innerValue = ref(props.modelValue)
const input = ref<HTMLInputElement>()
// 现在是否激活开关
const checked = computed(() => innerValue.value === props.activeValue)

const switchValue = () => {
  if (props.disabled) return
  // 切换开关状态
  // 如果当前是激活状态，切换到不激活状态
  // 如果当前是不激活状态，切换到激活状态
  const newValue = checked.value ? props.inactiveValue : props.activeValue
  innerValue.value = newValue
  console.log(
    checked.value,
    innerValue.value,
    props.inactiveValue,
    props.activeValue,
  )
  emits('update:modelValue', newValue)
  emits('change', newValue)
}

// 初始化时，根据props.modelValue设置input的checked属性
onMounted(() => {
  console.log(props.inactiveValue, props.activeValue)

  input.value!.checked = checked.value
})
// 监听checked变化，更新input的checked属性
watch(checked, (val) => {
  input.value!.checked = val
})
// 监听props.modelValue变化，更新innerValue
watch(
  () => props.modelValue,
  (newVal) => {
    innerValue.value = newVal
  },
)
</script>

<template>
  <div
    class="vk-switch"
    :class="{
      [`vk-switch--${size}`]: size,
      'is-disabled': disabled,
      'is-checked': checked,
    }"
    @click="switchValue"
  >
    <input
      ref="input"
      class="vk-switch__input"
      type="checkbox"
      :name="name"
      :disabled="disabled"
      role="switch"
      @keydown.enter="switchValue"
    />
    <div class="vk-switch__core">
      <div class="vk-switch__core-action"></div>
    </div>
  </div>
</template>
