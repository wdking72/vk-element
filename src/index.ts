import type { App } from 'vue'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import Button from '@/components/Button'
import Tooltip from '@/components/Tooltip'
import Icon from '@/components/Icon'
import Input from '@/components/Input'
import Select from '@/components/Select'
import DropDown from '@/components/DropDown'
import Switch from '@/components/Switch'
import Message, {
  clearAll as clearMessageAll,
  createMesssage,
} from '@/components/Message'
import Collapse, { CollapseItem } from '@/components/VkCollapse'
import Form, { FormItem } from '@/components/Form'

import '@/style/index.css'

library.add(fas)

const components = [
  Button,
  Tooltip,
  Icon,
  Input,
  Select,
  DropDown,
  Switch,
  Message,
  Collapse,
  CollapseItem,
  Form,
  FormItem,
]

const install = (app: App) => {
  components.forEach((component) => {
    app.component(component.name as string, component)
  })
}

export {
  install,
  Button,
  Tooltip,
  Icon,
  Input,
  Select,
  DropDown,
  Switch,
  Collapse,
  CollapseItem,
  Form,
  FormItem,
  Message,
  clearMessageAll,
  createMesssage,
}

export default {
  install,
}
