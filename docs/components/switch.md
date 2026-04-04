---
title: Switch | V-Element
description: Switch 组件的文档
---

# 基础用法

绑定v-model到一个Boolean类型的变量。 可以使用**--vk-switch-on-color**属性与**--vk-switch-off-color**属性来设置开关的背景色

<preview path="../demo/Switch/basic.vue" title="基础开关" description="Switch 基础开关"></preview>

## 支持自定义 value 类型

可以使用**active-value**与**inactive-value**属性，他们接受 boolean | number | string 类型的值

<preview path="../demo/Switch/custom-value.vue" title="自定义 value 类型" description="Switch 自定义 value 类型"></preview>

## 文字描述

使用**active-text**与**inactive-text** 属性来设置开关的描述文本

<preview path="../demo/Switch/text.vue" title="文字描述" description="Switch 文字描述"></preview>
