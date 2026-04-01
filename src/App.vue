<script setup lang="ts">
import { ref, onMounted, h } from 'vue' // 引入vnode构建复杂对象
import type { ButtonInstance } from './components/Button/types'
import { createMesssage } from './components/Message/method'
import VkIcon from './components/Icon/VkIcon.vue'
import VkButton from './components/Button/VkButton.vue'
import VkCollapse from './components/VkCollapse/VkCollapse.vue'
import VkCollapseItem from './components/VkCollapse/VkCollapseItem.vue'
// import VkTooltip from './components/Tooltip/VkTooltip.vue'
import type { manualOption } from './components/DropDown/type'
import VkDropDown from './components/DropDown/VkDropDown.vue'

import type { TooltipExpose } from './components/Tooltip/type'
const options = ref<manualOption[]>([
  {
    key: '1',
    label: '选项1',
  },
  {
    key: '2',
    label: h('b', '加粗的文字'),
    divided: true,
  },
  {
    key: '3',
    label: '选项3',
    disabled: true,
  },
  {
    key: '4',
    label: '选项4',
  },
])
const tooltipRef = ref<TooltipExpose | null>(null)
const open = () => tooltipRef.value?.open()
const close = () => tooltipRef.value?.close()

const buttonRef = ref<ButtonInstance | null>(null)
const trigger = ref<'hover' | 'click'>('click')

onMounted(() => {
  if (buttonRef.value) {
    console.log(buttonRef.value.ref)
  }
  createMesssage({
    type: 'success',
    message: 'hello',
    showClose: true,
    duration: 0,
  })
  // 创建实例
  const instance = createMesssage({
    message: 'hello again',
    showClose: true,
    duration: 0,
  })
  createMesssage({
    message: 'hello again again',
    showClose: true,
    duration: 0,
  })
  setTimeout(() => {
    openedValue.value = ['1', 'b']
    instance.destroy()
    // trigger.value = 'click'
    // trigger.value = 'click'
  }, 3000)
})
const openedValue = ref(['1'])
</script>

<template>
  <header>
    <VkDropDown
      :manul-options="options"
      :trigger="trigger"
      content="这是一个logo"
      placement="right"
    >
      <img
        src="./assets/logo.svg"
        alt="logo"
        style="width: 100px; height: 100px"
      />
      <template #content>
        <h1>侬好</h1>
      </template>
    </VkDropDown>
    <VkIcon icon="arrow-right" size="2xl" type="primary" />
  </header>

  <main>
    <div class="button">
      <VkButton circle>circle</VkButton>
      <VkButton plain>plain</VkButton>
      <VkButton round>round</VkButton>
      <VkButton disabled>disabled</VkButton>
      <br />
      <br />
      <div>
        <VkButton @click="open" type="primary">primary</VkButton>
        <VkButton @click="close" type="success">success</VkButton>
        <VkButton
          @click="
            createMesssage({
              message: 'hello again again',
              type: 'warning',
              showClose: true,
              duration: 0,
            })
          "
          type="danger"
          >danger</VkButton
        >
        <VkButton type="info">info</VkButton>
        <VkButton type="warning">warning</VkButton>
        <VkButton size="small">small</VkButton>
        <VkButton size="large">large</VkButton>
        <VkButton size="large" loading>loading</VkButton>
        <VkButton size="large" icon="arrow-up">arrow-up</VkButton>
      </div>
      <div>
        <VkButton plain type="primary">primary</VkButton>
        <VkButton plain type="success">success</VkButton>
        <VkButton plain type="danger">danger</VkButton>
        <VkButton plain type="info">info</VkButton>
        <VkButton plain type="warning">warning</VkButton>
        <VkButton plain size="small">small</VkButton>
        <VkButton plain size="large">large</VkButton>
      </div>
    </div>
    <div class="collpase">
      <VkCollapse accordion v-model="openedValue">
        <VkCollapseItem name="1" title="测试标题1">
          <p>测试内容1</p>
        </VkCollapseItem>
        <VkCollapseItem name="b">
          <template #header>
            <h1>一个加粗的标题b</h1>
          </template>
          一个厉害的内容
        </VkCollapseItem>
        <VkCollapseItem name="c" disabled>
          <template #header>
            <h1>一个禁用的标题c</h1>
          </template>
          一个厉害的内容
        </VkCollapseItem>
      </VkCollapse>
    </div>
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
