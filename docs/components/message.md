---
title: Message | VKelement
description: Message 组件的文档
---

# Message 消息提示

常用于主动操作后的反馈提示

## 基础用法

通过 `createMesssage` 方法创建不同类型的消息

<preview path="../demo/Message/Basic.vue" title="基础用法" description="Message 基础用法"></preview>

## 可关闭与持久化

设置 `showClose` 属性显示关闭按钮，设置 `duration` 为 0 不自动关闭

<preview path="../demo/Message/Close.vue" title="可关闭与持久化" description="Message 可关闭与持久化"></preview>

### Message Attributes 属性

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| message | 消息文字 | `string \| VNode` | — |
| type | 消息类型 | `enum` - `'success' \| 'error' \| 'info' \| 'warning'` | info |
| duration | 显示时间（毫秒），设为 0 不自动关闭 | `number` | 3000 |
| show-close | 是否显示关闭按钮 | `boolean` | false |
| offset | 消息偏移量 | `number` | 20 |

### 方法

| Name | Description | Type |
| --- | --- | --- |
| createMesssage | 创建消息提示 | `(props: CreateMessageProps) => MessageContext` |
| clearAll | 一键销毁所有消息 | `() => void` |
