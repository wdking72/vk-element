---
title: Dropdown | VKelement
description: Dropdown 组件的文档
---

# Dropdown 下拉菜单

将动作或菜单折叠到下拉菜单中

## 基础用法

将鼠标悬停或点击按钮即可展开下拉菜单

<preview path="../demo/Dropdown/Basic.vue" title="基础用法" description="Dropdown 基础用法"></preview>

### Dropdown Attributes 属性

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| manul-options | 下拉菜单选项列表 | `manualOption[]` | — |
| hide-after-close | 点击选项后是否自动关闭 | `boolean` | true |
| trigger | 触发方式 | `enum` - `'hover' \| 'click'` | hover |
| placement | 弹出位置 | `enum` - 参考 Popper.js placement | bottom |
| open-delay | 打开延迟（毫秒） | `number` | 0 |
| close-delay | 关闭延迟（毫秒） | `number` | 0 |

### manualOption Type

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| label | 选项标签 | `string \| VNode` | — |
| key | 选项唯一标识 | `string \| number` | — |
| disabled | 是否禁用 | `boolean` | false |
| divided | 是否显示分隔线 | `boolean` | false |

### Dropdown Events 事件

| Name | Description | Type |
| --- | --- | --- |
| select | 点击选项时触发 | `(value: string \| number) => void` |
| visable-change | 下拉菜单显示/隐藏时触发 | `(value: boolean) => void` |

### Dropdown Methods 方法

| Name | Description |
| --- | --- |
| show | 打开下拉菜单 |
| hide | 关闭下拉菜单 |
