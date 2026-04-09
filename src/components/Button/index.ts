import type { App } from 'vue'
import Button from './VkButton.vue'

Button.install = (app: App) => {
  app.component('VkButton', Button)
}

export default Button

export * from './types'
