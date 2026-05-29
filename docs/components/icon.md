---
title: Icon | VKelement
description: Icon 组件的文档
---

# Icon 图标

基于 Font Awesome 的图标组件

## 基础用法

使用 `type` 属性设置图标类型

<preview path="../demo/Icon/Basic.vue" title="基础用法" description="Icon 基础用法"></preview>

## 自定义颜色

使用 `color` 属性设置图标颜色

<preview path="../demo/Icon/Color.vue" title="自定义颜色" description="Icon 自定义颜色"></preview>

### Icon Attributes 属性

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| icon | 图标名称（Font Awesome） | `string \| string[]` | — |
| type | 图标类型 | `enum` - `'primary' \| 'success' \| 'info' \| 'warning' \| 'danger'` | — |
| color | 图标颜色 | `string` | — |
| size | 图标大小 | `string \| number` | — |
