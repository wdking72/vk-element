import type { App } from 'vue'
import Collapse from './VkCollapse.vue'
import CollapseItem from './VkCollapseItem.vue'

Collapse.install = (app: App) => {
  app.component('VkCollapse', Collapse)
}

CollapseItem.install = (app: App) => {
  app.component('VkCollapseItem', CollapseItem)
}

export default Collapse
export { CollapseItem }

export * from './types'
