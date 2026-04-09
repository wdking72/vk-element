import type { App } from 'vue'
import Input from './VkInput.vue'

Input.install = (app: App) => {
  app.component('VkInput', Input)
}

export default Input

export * from './type'
