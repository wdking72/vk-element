import type { Ref, InjectionKey } from 'vue'
export type NameType = string | number
export interface CollapseItemProps {
  name: NameType
  title?: string
  disabled?: boolean
  isActive?: boolean
}
// 处理provided和inject的类型
export interface CollapseContent {
  activeNames: Ref<NameType[]>
  handelClick: (item: NameType) => void
}
export const collapseContentKey: InjectionKey<CollapseContent> = Symbol('collapseContent')

export interface CollapseProp {
  modelValue: NameType[]
  accordion?: boolean
}
export interface CollapseItemEmit {
  (e: 'update:modelValue', item: NameType[]): void
  (e: 'change', item: NameType[]): void
}
