---
title: Select | V-Element
description: Select 组件的文档
---

# 选择器

当选项过多的时候，使用下拉菜单来展示选项

## 基础用法

适用广阔的基础单选 v-model 的值为当前的 option 的 value 属性值

<preview path="../demo/Select/basic.vue" title="基础选择器" description="Select 基础选择器"></preview>

## 一键清空

当用户点击选择器时，显示一键清空图标，点击图标可以清空选择器的值
设置`clearable`属性为true，即可显示一键清空图标
<preview path="../demo/Select/clearable.vue" title="一键清空" description="Select 一键清空"></preview>

## 自定义渲染选项标签

设置`renderLable`属性为一个函数，即可自定义渲染选项标签
<preview path="../demo/Select/customRender.vue" title="自定义渲染选项标签" description="Select 自定义渲染选项标签"></preview>

## 可筛选选项

设置`filterable`属性为true，即可显示筛选图标
<preview path="../demo/Select/filterable.vue" title="可筛选选项" description="Select 可筛选选项"></preview>
