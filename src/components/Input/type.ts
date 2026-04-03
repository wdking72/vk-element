export interface InputProps {
  type: string
  modelValue: string
  size?: 'large' | 'small'
  disabled?: boolean // 是否禁用
  clearable?: boolean // 一键清空
  showPassword?: boolean // 密码框是否显示密码
}
export interface InputEmits {
  (e: 'update:modelValue', value: string): void
}
