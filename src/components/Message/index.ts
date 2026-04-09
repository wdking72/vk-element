import type { App } from 'vue'
import Message from './VkMessage.vue'
import { clearAll, createMesssage } from './method'

Message.install = (app: App) => {
  app.component('VkMessage', Message)
}

export default Message
export { clearAll, createMesssage }

export * from './type'
