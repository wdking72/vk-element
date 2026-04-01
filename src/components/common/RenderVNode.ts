import { defineComponent } from 'vue'
// 用于渲染vNode
const RenderVNode = defineComponent({
  props: {
    vNode: {
      type: [String, Object], // Object 是为了表示自定义的 VNode 类型
      required: true,
    },
  },
  setup(props) {
    return () => props.vNode
  },
})
export default RenderVNode
