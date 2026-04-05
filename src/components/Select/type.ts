export interface SelectOption {
  lable: string
  value: string
  disabled?: boolean
}

export interface SelectProps {
  // 选项
  options: SelectOption[]
  // 选中值 v-model
  modelValue: string
  // 一些基本的表单属性
  placeholder: string
  disabled?: boolean
}

export interface SelectEmits {
  (e: 'update:modelValue', value: string): void
  (e: 'change', value: string): void
  (e: 'visible-change', visible: boolean): void // 下拉菜单显示隐藏时触发
}
