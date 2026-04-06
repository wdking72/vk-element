import type { VNode } from 'vue'
export interface SelectOption {
  lable: string
  value: string
  disabled?: boolean
}
export type RenderLableFunc = (e: SelectOption) => VNode
export type FilterableFunc = (value: string) => SelectOption[]
export interface SelectProps {
  // 选项
  options: SelectOption[]
  // 选中值 v-model
  modelValue: string
  // 一些基本的表单属性
  placeholder: string
  disabled?: boolean
  clearable?: boolean // 一键清空（改为可选）
  renderLable?: RenderLableFunc // 自定义渲染选项标签
  filterable?: boolean // 是否可筛选
  filterMethod?: FilterableFunc // 自定义筛选方法
}
// 用于记录下拉菜单的状态
export interface SelectState {
  inputValue: string
  selectOption: SelectOption | null
  mouseHover: boolean
  hightIndex: number // 高亮选项索引
}
export interface SelectEmits {
  (e: 'update:modelValue', value: string): void
  (e: 'change', value: string): void
  (e: 'visible-change', visible: boolean): void // 下拉菜单显示隐藏时触发
  (e: 'clear'): void // 一键清空时触发
}
