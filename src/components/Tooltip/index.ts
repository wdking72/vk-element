import type { App } from 'vue'
import Tooltip from './VkTooltip.vue'

Tooltip.install = (app: App) => {
  app.component('VkTooltip', Tooltip)
}

export default Tooltip

export * from './type'
