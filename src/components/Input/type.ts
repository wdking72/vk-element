export interface InputProps {
  type?: string
  modelValue?: string
  size?: 'large' | 'small'
  disabled?: boolean // 是否禁用
  clearable?: boolean // 一键清空
  showPassword?: boolean // 密码框是否显示密码
  placeholder?: string // 占位符
  readonly?: boolean // 是否只读
  autocomplete?: string // 自动完成
  autofocus?: boolean // 是否自动获得焦点
  form?: string // 所属表单的名称
}
export interface InputEmits {
  (e: 'update:modelValue', value: string): void
  (e: 'blur', value: FocusEvent): void // 失去焦点时触发
  (e: 'focus', value: FocusEvent): void // 获得焦点时触发
  // change是当输入框失去焦点时触发
  (e: 'change', value: string): void
  // input是只要值改变就会触发
  (e: 'input', value: string): void

  (e: 'clear'): void //自定义事件
}
export interface InputInstance {
  ref: HTMLInputElement | HTMLTextAreaElement
}
