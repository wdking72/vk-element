---
title: Collapse | VKelement
description: Collapse 组件的文档
---

# Collapse 折叠面板

通过折叠面板收纳内容区域

## 基础用法

可同时展开多个面板，面板之间互不影响

<preview path="../demo/Collapse/Basic.vue" title="基础用法" description="Collapse 基础用法"></preview>

## 手风琴模式

使用 `accordion` 属性，每次只能展开一个面板

<preview path="../demo/Collapse/Accordion.vue" title="手风琴模式" description="Collapse 手风琴模式"></preview>

### Collapse Attributes 属性

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | 当前激活的面板 name 数组 | `NameType[]` | [] |
| accordion | 是否开启手风琴模式 | `boolean` | false |

### Collapse Events 事件

| Name | Description | Type |
| --- | --- | --- |
| change | 当前激活的面板发生变化时触发 | `(value: NameType[]) => void` |
| update:model-value | 组件内部更新 v-model 时触发 | `(value: NameType[]) => void` |

### CollapseItem Attributes 属性

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| name | 唯一标识符 | `string \| number` | — |
| title | 面板标题 | `string` | — |
| disabled | 是否禁用 | `boolean` | false |

### CollapseItem Slots 插槽

| Name | Description |
| --- | --- |
| default | 面板内容 |
| header | 自定义面板标题 |
