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
// export type FormRules = Record<string, RuleItem[]>

export interface FormProps {
  model: Record<string, any>
  rules: Record<string, any[]>
}

export interface FormContext extends FormProps {}

export const formContextKey: InjectionKey<FormContext> =
  Symbol('formContextKey')

export interface FormValidateFailure {
  errors: ValidateError[] | null
  faileds: ValidateFieldsError[]
}
