import { computed, ref } from 'vue'
const zIndex = ref(0)
const useZIndex = (initial = 1000) => {
  const initialZIndex = ref(initial)
  const currentZIndex = computed(() => zIndex.value + initialZIndex.value)
  const nextZIndex = () => {
    zIndex.value++
    return currentZIndex.value
  }
  return {
    initialZIndex,
    currentZIndex,
    nextZIndex,
  }
}
export default useZIndex
