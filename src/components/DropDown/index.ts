import type { App } from 'vue'
import DropDown from './VkDropDown.vue'

DropDown.install = (app: App) => {
  app.component('VkDropDown', DropDown)
}

export default DropDown

export * from './type'
