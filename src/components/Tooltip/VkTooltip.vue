<script setup lang="ts">
import { onUnmounted, nextTick, reactive, ref, watch, computed } from 'vue'
import { createPopper } from '@popperjs/core'
import type { Instance } from '@popperjs/core'
import type { TooltipProps, TooltipEmits, TooltipExpose } from './type'
import { debounce } from 'lodash-es'

defineOptions({
  name: 'VkTooltip',
})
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
const isFirstRender = ref(true)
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
  isOpen.value = true
  emit('visible-change', true)
}

const close = () => {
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
  async (newValue) => {
    if (newValue) {
      await nextTick()
      if (triggerNode.value && propperNode.value) {
        if (isFirstRender.value) {
          propperInstance = createPopper(
            triggerNode.value,
            propperNode.value,
            popperOptions.value,
          )
          isFirstRender.value = false
        } else {
          propperInstance?.setOptions(popperOptions.value)
        }
        propperNode.value.style.visibility = 'visible'
        await nextTick()
        propperInstance?.update()
      }
    } else {
      if (propperNode.value) {
        propperNode.value.style.visibility = 'hidden'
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
      <div
        v-show="isOpen"
        class="vk-tooltip__popper"
        ref="propperNode"
        style="visibility: hidden"
      >
        <slot name="content">{{ content }} </slot>
        <div id="arrow" data-popper-arrow></div>
      </div>
    </transition>
  </div>
</template>
