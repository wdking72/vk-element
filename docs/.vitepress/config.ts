import { defineConfig } from 'vitepress'
import { resolve } from 'path'
import {
  containerPreview,
  componentPreview,
} from '@vitepress-demo-preview/plugin'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'My Awesome Project',
  description: 'A VitePress Site',
  vite: {
    resolve: {
      alias: {
        '@': resolve(__dirname, '../../src'),
      },
    },
  },
  markdown: {
    config(md) {
      md.use(containerPreview)
      md.use(componentPreview)
    },
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: '组件', link: '/components/button.md' },
    ],

    sidebar: [{
        text: '基础组件',
        items: [
          { text: 'Button 按钮组件', link: '/components/button.md' },
          { text: 'Input 输入框组件', link: '/components/input.md' },
          { text: 'Switch 开关组件', link: '/components/switch.md' },
          { text: 'Select 下拉菜单组件', link: '/components/select.md' },
          { text: 'Form 表单组件', link: '/components/form.md' },
          { text: 'Collapse 折叠面板', link: '/components/collapse.md' },
          { text: 'Dropdown 下拉菜单', link: '/components/dropdown.md' },
          { text: 'Icon 图标', link: '/components/icon.md' },
          { text: 'Message 消息提示', link: '/components/message.md' },
          { text: 'Tooltip 文字提示', link: '/components/tooltip.md' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' },
    ],
  },
})
