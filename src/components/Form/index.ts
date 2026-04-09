import type { App } from 'vue'
import Form from './VkForm.vue'
import FormItem from './VkFormItem.vue'

Form.install = (app: App) => {
  app.component('VkForm', Form)
}

FormItem.install = (app: App) => {
  app.component('VkFormItem', FormItem)
}

export default Form
export { FormItem }

export * from './type'
