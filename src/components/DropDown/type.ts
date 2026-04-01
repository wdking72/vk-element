import type { TooltipProps } from '../Tooltip/type'
import type { VNode } from 'vue'

export interface DropdownProps extends TooltipProps {
  manulOptions: manualOption[]
  hideAfterClose?: boolean
}

export interface manualOption {
  label: string | VNode
  key: string | number
  disabled?: boolean
  divided?: boolean
}

export interface DropdownEmits {
  (e: 'visable-change', value: boolean): void
  (e: 'select', value: string | number): void
}

export interface DropdownInstance {
  show: () => void
  hide: () => void
}
