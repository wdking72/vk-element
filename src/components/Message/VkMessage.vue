<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import VkIcon from '../Icon/VkIcon.vue'
import type { MessageProps } from './type'
import { getLastInstance, getLastBottomOffset } from './method'
import addEventListener from '../../hooks/useEventListener'

// 渲染VNode的函数
import RenderVNode from '../common/RenderVNode'

defineOptions({
  name: 'VkMessage',
})
// 设置默认属性
const props = withDefaults(defineProps<MessageProps>(), {
  duration: 3000,
  type: 'info',
  offset: 20,
  transitionName: 'fade-up',
})
// 控制显示隐藏
const visible = ref(false)
const prevInstance = getLastInstance()
console.log('prev', prevInstance)
// offset计算
const messageRef = ref<HTMLDivElement>() //获取messageDom
const height = ref(0) // 初始div高度
const lastOffset = computed(() => getLastBottomOffset(props.id)) // 获取最上一个实例的底部偏移量
const topOffset = computed(() => lastOffset.value + props.offset) // 计算顶部偏移量
const bottomOffset = computed(() => topOffset.value + height.value) // 计算底部偏移量
const cssStyle = computed(() => ({
  top: `${topOffset.value}px`, // 顶部偏移量
  zIndex: props.zIndex, // z-index
}))
// 设置关闭的函数
let timer: number | undefined = undefined
const setTimer = () => {
  if (props.duration === 0) return
  timer = setTimeout(() => {
    visible.value = false
  }, props.duration)
}
const clearTimer = () => {
  clearTimeout(timer)
}
// 组件挂载时，显示消息
onMounted(async () => {
  visible.value = true
  // 等待组件挂载完成
  // await nextTick()
  // height.value = messageRef.value!.getBoundingClientRect().height // 获取组件高度
  setTimer()
})
const destoryComponent = () => {
  props.onDestory()
}
const updateHeight = () => {
  height.value = messageRef.value!.getBoundingClientRect().height // 获取组件高
}
// 监听键盘事件
function keydown(e: Event) {
  const event = e as KeyboardEvent
  if (event.code === 'Escape') {
    visible.value = false
  }
}
addEventListener(document, 'keydown', keydown)
// 监测visible变化，当visible为false时，销毁组件(transition动画完成后销毁)
// watch(visible, (newVal) => {
//   if (!newVal) {
//     props.onDestory()
//   }
// })
defineExpose({
  bottomOffset, // 暴露bottomOffset属性，方便下一个计算
  visible,
})
</script>
<template>
  <Transition
    @enter="updateHeight"
    @after-leave="destoryComponent"
    :name="transitionName"
  >
    <div
      :style="cssStyle"
      ref="messageRef"
      v-show="visible"
      class="vk-message"
      :class="{
        [`vk-message--${props.type}`]: props.type,
        'show-colse': props.showClose,
      }"
      role="alert"
      @mouseover="clearTimer"
      @mouseout="setTimer"
    >
      <div class="vk-message__content">
        <!-- v-if="props.message"类型收窄 -->
        <slot
          ><RenderVNode :v-node="props.message" v-if="props.message" />
          {{ height }} {{ bottomOffset }} {{ topOffset }} {{ lastOffset }}
          {{ offset }}
        </slot>
      </div>
      <!-- @click.stop用于阻止事件冒泡, 如果没有stop, 父级的click事件也会触发 -->
      <div
        @click.stop="visible = false"
        class="vk-message__close"
        v-if="props.showClose"
      >
        <!-- 叉号 -->
        <VkIcon icon="xmark" />
      </div>
    </div>
  </Transition>
</template>
