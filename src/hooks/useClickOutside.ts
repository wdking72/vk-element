import { onMounted, onUnmounted, type Ref } from 'vue'

export const useClicjOutside = (
  elment: Ref<undefined | HTMLElement>,
  callback: (e: MouseEvent) => void,
) => {
  const handleClick = (e: MouseEvent) => {
    if (elment.value && e.target) {
      if (!elment.value.contains(e.target as HTMLElement)) {
        callback(e)
      }
    }
  }
  onMounted(() => {
    document.addEventListener('click', handleClick)
  })
  onUnmounted(() => {
    document.removeEventListener('click', handleClick)
  })
}
