---
title: Tooltip | VKelement
description: Tooltip 组件的文档
---

# Tooltip 文字提示

常用于展示鼠标 hover 或点击时的提示信息

## 基础用法

使用 `content` 属性设置提示文字

<preview path="../demo/Tooltip/Basic.vue" title="基础用法" description="Tooltip 基础用法"></preview>

## 不同位置

使用 `placement` 属性设置提示框位置

<preview path="../demo/Tooltip/Placement.vue" title="不同位置" description="Tooltip 不同位置"></preview>

## 点击触发

使用 `trigger` 属性设置触发方式为点击

<preview path="../demo/Tooltip/Click.vue" title="点击触发" description="Tooltip 点击触发"></preview>

### Tooltip Attributes 属性

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| content | 显示内容 | `string` | — |
| trigger | 触发方式 | `enum` - `'hover' \| 'click'` | hover |
| placement | 弹出位置 | `enum` - 参考 Popper.js placement | bottom |
| open-delay | 打开延迟（毫秒） | `number` | 0 |
| close-delay | 关闭延迟（毫秒） | `number` | 0 |
| manual | 是否开启手动模式 | `boolean` | false |
| transition | 动画名称 | `string` | fade |

### Tooltip Events 事件

| Name | Description | Type |
| --- | --- | --- |
| visible-change | 显示/隐藏状态变化时触发 | `(value: boolean) => void` |
| click-outside | 点击外部区域时触发 | `(value: boolean) => void` |

### Tooltip Methods 方法

| Name | Description |
| --- | --- |
| open | 打开提示 |
| close | 关闭提示 |
