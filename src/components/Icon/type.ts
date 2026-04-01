import type { FontAwesomeIconProps } from '@fortawesome/vue-fontawesome'
export interface VkIconProps extends FontAwesomeIconProps {
  type?: 'primary' | 'success' | 'info' | 'warning' | 'danger'
  color?: string
}
