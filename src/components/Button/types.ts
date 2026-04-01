// 定义button的类型
export type ButtonType = 'primary' | 'success' | 'info' | 'warning' | 'danger'
export type ButtonSize = 'small' | 'large'
// button 原生属性
export type NativeType = 'button' | 'reset' | 'submit'
// button实例
export type ButtonInstance = {
  ref: HTMLButtonElement
}
export interface ButtonProps {
  type?: ButtonType
  size?: ButtonSize
  plain?: boolean
  round?: boolean
  circle?: boolean
  disabled?: boolean
  nativeType?: NativeType
  autofocus?: boolean
  loading?: boolean
  icon?: string
}
