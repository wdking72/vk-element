<script setup lang="ts">
import { inject, computed } from 'vue'
import type { CollapseItemProps, CollapseContent } from './types'
import { collapseContentKey } from './types'
import VkIcon from '../Icon/VkIcon.vue'

defineOptions({
  name: 'VkCollapseItem',
})
const props = defineProps<CollapseItemProps>()
const collapseContent = inject<CollapseContent>(collapseContentKey)
const isActive = computed(() =>
  collapseContent?.activeNames.value.includes(props.name),
)
const handleClick = () => {
  if (props.disabled) return
  collapseContent?.handelClick(props.name)
}
// 动画效果
const transitionEvent: Record<string, (el: HTMLElement) => void> = {
  beforeEnter(el) {
    el.style.height = '0'
  },
  enter(el) {
    el.style.height = `${el.scrollHeight}px`
    el.style.overflow = 'hidden'
  },
  afterEnter(el) {
    el.style.height = ''
    el.style.overflow = ''
  },
  beforeLeave(el) {
    el.style.height = `${el.scrollHeight}px`
  },
  leave(el) {
    el.style.height = '0'
    el.style.overflow = 'hidden'
  },
  afterLeave(el) {
    el.style.height = ''
    el.style.overflow = ''
  },
}
</script>
<template>
  <div class="vk-collapse-item" :class="{ 'is-disabled': disabled }">
    <div
      class="vk-collapse-item__header"
      :class="{ 'is-disabled': disabled, 'is-active': isActive }"
      :id="`item-header-${name}`"
      @click="handleClick"
    >
      <slot name="header">{{ title }}</slot>
      <VkIcon class="header-angle" icon="angle-right"></VkIcon>
    </div>
    <Transition name="slide" v-on="transitionEvent">
      <div class="vk-collapse-item__content__wrapper" v-show="isActive">
        <div class="vk-collapse-item__content" :id="`item-content-${name}`">
          <slot></slot>
        </div>
      </div>
    </Transition>
  </div>
</template>
