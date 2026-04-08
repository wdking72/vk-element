import type { InjectionKey } from 'vue'
import type {
  RuleItem,
  ValidateError,
  ValidateFieldsError,
} from 'async-validator'

export interface VkFormItemProps {
  label: string
  prop?: string
}
//表单校验规则的类型
// export interface FormItemRule extends RuleItem {
//   trigger?: string
// }
// export type FormRules = Record<string, FormItemRule[]>

export interface FormProps {
  model: Record<string, any>
  // rules: FormRules
  rules: Record<string, any[]>
}

export interface FormContext extends FormProps {
  // 添加校验项
  addField: (field: FormItemContext) => void
  // 移除校验项
  removeField: (field: FormItemContext) => void
}

export interface ValidateStatusProp {
  status: 'init' | 'success' | 'error'
  errorMsg: string
  loading: boolean
}

export interface FormItemContext {
  prop: string // 传递校验项
  validate: (trigger?: string) => Promise<any>
  resetField: () => void
  clearValidate: () => void
}

export const formContextKey: InjectionKey<FormContext> =
  Symbol('formContextKey')
export const formItemContextKey: InjectionKey<FormItemContext> =
  Symbol('formItemContextKey')

export interface FormValidateFailure {
  errors: ValidateError[] | null
  fields: ValidateFieldsError
}

export interface FormItemInstance {
  validateStatus: ValidateStatusProp
  validate: (trigger?: string) => Promise<any>
  resetField: () => void
  clearValidate: () => void
}

export interface FormInstance {
  validate: () => Promise<any>
  resetFields: (props?: string[]) => void
  clearValidate: (props?: string[]) => void
}
