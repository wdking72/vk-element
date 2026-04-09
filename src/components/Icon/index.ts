import type { App } from 'vue'
import Icon from './VkIcon.vue'

Icon.install = (app: App) => {
  app.component('VkIcon', Icon)
}

export default Icon

export * from './type'
