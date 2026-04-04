// export type switchValueType = boolean | number | string

export interface SwitchProps {
  modelValue: boolean
  disabled?: boolean
  activeText?: string
  inactiveText?: string
  activeValue?: boolean // 开关激活时的值
  inactiveValue?: boolean // 开关不激活时的值
  name?: string
  id?: string
  size?: 'small' | 'large'
}

export interface SwitchEmits {
  (e: 'change', value: boolean): void
  (e: 'update:modelValue', value: boolean): void
}
