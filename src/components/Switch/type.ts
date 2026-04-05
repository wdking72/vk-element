export type switchValueType = boolean | number | string

export interface SwitchProps {
  modelValue: switchValueType
  disabled?: boolean
  activeText?: string
  inactiveText?: string
  activeValue?: switchValueType // 开关激活时的值
  inactiveValue?: switchValueType // 开关不激活时的值
  name?: string
  id?: string
  size?: 'small' | 'large'
}

export interface SwitchEmits {
  (e: 'change', value: switchValueType): void
  (e: 'update:modelValue', value: switchValueType): void
}
