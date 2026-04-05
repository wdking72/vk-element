import type { Placement, Options } from '@popperjs/core'
export interface TooltipProps {
  content?: string
  trigger?: 'click' | 'hover'
  placement?: Placement
  manual?: boolean
  popperOptions?: Partial<Options>
  transition?: string
  openDelay?: number
  closeDelay?: number
}

export type TooltipEmits = {
  (e: 'visible-change', value: boolean): void
  (e: 'click-outside', value: boolean): void
}
export interface TooltipExpose {
  open: () => void
  close: () => void
}
