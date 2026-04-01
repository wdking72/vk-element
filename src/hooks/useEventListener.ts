import { onMounted, onUnmounted, isRef, unref, watch } from 'vue'
import type { Ref } from 'vue'
export default function addEventListener(
  target: Ref<EventTarget | null> | EventTarget, // 可以接受响应式对象
  event: string,
  handeler: (e: Event) => void,
) {
  onMounted(() => {
    // 判断该target是否为响应式对象
    if (isRef(target)) {
      watch(target, (val, oldVal) => {
        // 移除老对象的监听器 val可能不存在
        oldVal?.removeEventListener(event, handeler)
        // 添加新对象的监听器
        val?.addEventListener(event, handeler)
      })
    } else {
      // 调用添加事件监听器
      target.addEventListener(event, handeler)
    }
  })
  onUnmounted(() => {
    // 调用移除事件监听器  unref(target) 可以获取响应式对象的原始值
    unref(target)?.removeEventListener(event, handeler)
  })
}
