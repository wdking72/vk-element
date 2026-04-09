<script setup lang="ts">
import { onUnmounted, reactive, ref, watch, computed } from 'vue'
import { createPopper } from '@popperjs/core'
import type { Instance } from '@popperjs/core'
import type { TooltipProps, TooltipEmits, TooltipExpose } from './type'
import { debounce } from 'lodash-es'

defineOptions({
  name: 'VkTooltip',
})
let openTimes = 0 // 监控开关次数
let closeTimes = 0 // 监控开关次数
const props = withDefaults(defineProps<TooltipProps>(), {
  placement: 'bottom',
  trigger: 'hover',
  transition: 'fade',
  openDelay: 0, // 默认延迟开关时间
  closeDelay: 0,
})

const popperOptions = computed(() => {
  return {
    placement: props.placement,
    modifiers: [
      {
        name: 'offset',
        options: {
          offset: [0, 9],
        },
      },
    ],
    ...props.popperOptions,
  }
})
const emit = defineEmits<TooltipEmits>()
const triggerNode = ref<HTMLElement | null>(null)
const propperNode = ref<HTMLElement | null>(null)
let propperInstance: Instance | null = null
const isOpen = ref(false)
let event: Record<string, () => void> = reactive({})
let outerEvent: Record<string, () => void> = reactive({})
const HTMLref = ref<HTMLElement | undefined>(undefined)
import { useClickOutside } from '@/hooks/useClickOutside'
useClickOutside(HTMLref, () => {
  if (props.trigger === 'click' && isOpen.value && !props.manual) {
    close()
  }
  if (isOpen.value) {
    emit('click-outside', true)
  }
})

const open = () => {
  openTimes++
  console.log('openTimes', openTimes)
  isOpen.value = true
  emit('visible-change', true)
}
const close = () => {
  closeTimes++
  console.log('closeTimes', closeTimes)
  isOpen.value = false
  emit('visible-change', false)
}
const debounceOpen = debounce(open, props.openDelay)
const debounceClose = debounce(close, props.closeDelay)
const finalOpen = () => {
  debounceClose.cancel()
  debounceOpen()
}
const finalClose = () => {
  debounceOpen.cancel()
  debounceClose()
}

const toggleOpen = () => {
  if (isOpen.value) {
    finalClose()
  } else {
    finalOpen()
  }
}

const attachEvent = () => {
  if (props.trigger === 'hover') {
    event['mouseenter'] = finalOpen
    outerEvent['mouseleave'] = finalClose
  } else if (props.trigger === 'click') {
    event['click'] = toggleOpen
  }
}
if (!props.manual) {
  attachEvent()
}
watch(
  () => props.trigger,
  (newTrigger, oldTrigger) => {
    if (newTrigger !== oldTrigger && !props.manual) {
      event = {}
      outerEvent = {}
      attachEvent()
    }
  },
)
watch(
  () => props.manual,
  (newManual) => {
    if (newManual) {
      event = {}
      outerEvent = {}
    } else {
      attachEvent()
    }
  },
)
watch(
  () => isOpen.value,
  (newValue) => {
    if (newValue) {
      if (triggerNode.value && propperNode.value) {
        propperInstance = createPopper(
          triggerNode.value,
          propperNode.value,
          popperOptions.value,
        )
      } else {
        propperInstance?.destroy() // 当触发节点或内容节点不存在时，销毁实例per实例
      }
    }
  },
  { flush: 'post' },
)
onUnmounted(() => {
  propperInstance?.destroy()
})
defineExpose<TooltipExpose>({
  open: finalOpen,
  close: finalClose,
})
</script>
<template>
  <div class="vk-tooltip" v-on="outerEvent" ref="HTMLref">
    <div class="vk-tooltip__trigger" ref="triggerNode" v-on="event">
      <slot></slot>
    </div>
    <transition :name="transition">
      <div v-if="isOpen" class="vk-tooltip__popper" ref="propperNode">
        <slot name="content">{{ content }} </slot>
        <div id="arrow" data-popper-arrow></div>
      </div>
    </transition>
  </div>
</template>
