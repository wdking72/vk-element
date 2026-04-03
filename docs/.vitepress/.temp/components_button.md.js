import { defineComponent, computed, mergeProps, unref, useSSRContext, ref, withCtx, createTextVNode, resolveComponent, createVNode } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot } from "vue/server-renderer";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  ...{
    name: "VkIcon",
    inheritAttrs: false
  },
  __name: "VkIcon",
  __ssrInlineRender: true,
  props: {
    type: {},
    color: {},
    border: { type: Boolean },
    fixedWidth: { type: Boolean },
    flip: { type: [String, Boolean] },
    icon: {},
    mask: {},
    maskId: {},
    listItem: { type: Boolean },
    pull: {},
    pulse: { type: Boolean },
    rotation: {},
    rotateBy: { type: Boolean },
    swapOpacity: { type: Boolean },
    size: {},
    spin: { type: Boolean },
    transform: {},
    symbol: { type: [Boolean, String] },
    title: {},
    titleId: {},
    inverse: { type: Boolean },
    bounce: { type: Boolean },
    shake: { type: Boolean },
    beat: { type: Boolean },
    fade: { type: Boolean },
    beatFade: { type: Boolean },
    spinPulse: { type: Boolean },
    spinReverse: { type: Boolean },
    widthAuto: { type: Boolean }
  },
  setup(__props) {
    const props = __props;
    const customColor = computed(() => props.color ? { color: props.color } : {});
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<i${ssrRenderAttrs(mergeProps(_ctx.$attrs, {
        class: ["vk-icon", {
          [`vk-icon--${props.type}`]: props.type
        }],
        style: customColor.value
      }, _attrs))}>`);
      _push(ssrRenderComponent(unref(FontAwesomeIcon), _ctx.$props, null, _parent));
      _push(`</i>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/Icon/VkIcon.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "VkButton",
  __ssrInlineRender: true,
  props: {
    type: {},
    size: {},
    plain: { type: Boolean },
    round: { type: Boolean },
    circle: { type: Boolean },
    disabled: { type: Boolean },
    nativeType: { default: "button" },
    autofocus: { type: Boolean },
    loading: { type: Boolean },
    icon: {}
  },
  setup(__props, { expose: __expose }) {
    const _ref = ref();
    __expose({
      ref: _ref
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        ref_key: "_ref",
        ref: _ref,
        class: ["vk-button", {
          [`vk-button--${__props.type}`]: __props.type,
          [`vk-button--${__props.size}`]: __props.size,
          "is-plain": __props.plain,
          "is-round": __props.round,
          "is-circle": __props.circle,
          "is-disabled": __props.disabled,
          "is-loading": __props.loading
        }],
        type: __props.nativeType,
        autofocus: __props.autofocus,
        disabled: __props.disabled || __props.loading
      }, _attrs))}>`);
      if (__props.loading) {
        _push(ssrRenderComponent(_sfc_main$3, {
          icon: "spinner",
          spin: ""
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (__props.icon) {
        _push(ssrRenderComponent(_sfc_main$3, { icon: __props.icon }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (_ctx.$slots.default) {
        _push(`<span>`);
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
        _push(`</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</button>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/Button/VkButton.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "VkButton",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$2, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`默认按钮`);
          } else {
            return [
              createTextVNode("默认按钮")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$2, { type: "primary" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`primary`);
          } else {
            return [
              createTextVNode("primary")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$2, { type: "danger" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`danger`);
          } else {
            return [
              createTextVNode("danger")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$2, { type: "info" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`info`);
          } else {
            return [
              createTextVNode("info")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$2, { type: "success" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`success`);
          } else {
            return [
              createTextVNode("success")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$2, { loading: "" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`loading`);
          } else {
            return [
              createTextVNode("loading")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("demo/Button/VkButton.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __pageData = JSON.parse('{"title":"Button | VKelement","description":"Button 组件的文档","frontmatter":{"title":"Button | VKelement","description":"Button 组件的文档"},"headers":[],"relativePath":"components/button.md","filePath":"components/button.md"}');
const __default__ = { name: "components/button.md" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...__default__,
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_demo_preview = resolveComponent("demo-preview");
      _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="button-按钮组件" tabindex="-1">Button 按钮组件 <a class="header-anchor" href="#button-按钮组件" aria-label="Permalink to “Button 按钮组件”">​</a></h1><p>常见的操作按钮</p><h2 id="基础用法" tabindex="-1">基础用法 <a class="header-anchor" href="#基础用法" aria-label="Permalink to “基础用法”">​</a></h2><p>使用<code>type</code>、 <code>plain</code>、 <code>round</code>和 <code>circle</code>属性来定义按钮的样式。</p>`);
      _push(ssrRenderComponent(_component_demo_preview, {
        title: "基础用法",
        description: "Button 组件基础用法",
        code: "%3Cscript%20setup%20lang=%22ts%22%3E%0D%0Aimport%20Button%20from%20'@/components/Button/VkButton.vue'%0D%0A%3C/script%3E%0D%0A%3Ctemplate%3E%0D%0A%20%20%3CButton%3E%E9%BB%98%E8%AE%A4%E6%8C%89%E9%92%AE%3C/Button%3E%0D%0A%20%20%3CButton%20type=%22primary%22%3Eprimary%3C/Button%3E%0D%0A%20%20%3CButton%20type=%22danger%22%3Edanger%3C/Button%3E%0D%0A%20%20%3CButton%20type=%22info%22%3Einfo%3C/Button%3E%0D%0A%20%20%3CButton%20type=%22success%22%3Esuccess%3C/Button%3E%0D%0A%20%20%3CButton%20loading%3Eloading%3C/Button%3E%0D%0A%3C/template%3E%0D%0A",
        showCode: "%3Cpre%3E%3C!--%3A%3Amarkdown-it-async%3A%3A2h4fw2tnolym0ciw8nl0o%3A%3A--%3E%3Ccode%3E%26lt%3Bscript%20setup%20lang%3D%26quot%3Bts%26quot%3B%26gt%3B%0D%0Aimport%20Button%20from%20%26%23039%3B%40%2Fcomponents%2FButton%2FVkButton.vue%26%23039%3B%0D%0A%26lt%3B%2Fscript%26gt%3B%0D%0A%26lt%3Btemplate%26gt%3B%0D%0A%20%20%26lt%3BButton%26gt%3B%E9%BB%98%E8%AE%A4%E6%8C%89%E9%92%AE%26lt%3B%2FButton%26gt%3B%0D%0A%20%20%26lt%3BButton%20type%3D%26quot%3Bprimary%26quot%3B%26gt%3Bprimary%26lt%3B%2FButton%26gt%3B%0D%0A%20%20%26lt%3BButton%20type%3D%26quot%3Bdanger%26quot%3B%26gt%3Bdanger%26lt%3B%2FButton%26gt%3B%0D%0A%20%20%26lt%3BButton%20type%3D%26quot%3Binfo%26quot%3B%26gt%3Binfo%26lt%3B%2FButton%26gt%3B%0D%0A%20%20%26lt%3BButton%20type%3D%26quot%3Bsuccess%26quot%3B%26gt%3Bsuccess%26lt%3B%2FButton%26gt%3B%0D%0A%20%20%26lt%3BButton%20loading%26gt%3Bloading%26lt%3B%2FButton%26gt%3B%0D%0A%26lt%3B%2Ftemplate%26gt%3B%0D%3C%2Fcode%3E%3C%2Fpre%3E",
        suffixName: "vue",
        absolutePath: "C:\\Users\\wdking\\Desktop\\项目\\组件库\\vue-VKelement\\docs\\demo\\Button\\VkButton.vue",
        relativePath: "../demo/Button/VkButton.vue"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$1, null, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<h3 id="button-attributes-属性" tabindex="-1">Button Attributes 属性 <a class="header-anchor" href="#button-attributes-属性" aria-label="Permalink to “Button Attributes 属性”">​</a></h3><table tabindex="0"><thead><tr><th>Name</th><th>Description</th><th>Type</th><th>Default</th></tr></thead><tbody><tr><td>size</td><td>button size</td><td><code>enum</code> - <code>&#39;large&#39;| &#39;small&#39;</code></td><td>—</td></tr><tr><td>type</td><td>button type</td><td><code>enum</code> - <code>&#39;primary&#39;| &#39;success&#39;| &#39;warning&#39;| &#39;danger&#39;| &#39;info&#39;</code></td><td>—</td></tr><tr><td>plain</td><td>determine whether it&#39;s a plain button</td><td><code>boolean</code></td><td>false</td></tr><tr><td>round</td><td>determine whether it&#39;s a round button</td><td><code>boolean</code></td><td>false</td></tr><tr><td>circle</td><td>determine whether it&#39;s a circle button</td><td><code>boolean</code></td><td>false</td></tr><tr><td>loading</td><td>determine whether it&#39;s loading</td><td><code>boolean</code></td><td>false</td></tr><tr><td>disabled</td><td>disable the button</td><td><code>boolean</code></td><td>false</td></tr><tr><td>icon</td><td>icon component</td><td><code>string</code></td><td>—</td></tr><tr><td>autofocus</td><td>same as native button&#39;s <code>autofocus</code></td><td><code>boolean</code></td><td>false</td></tr><tr><td>native-type</td><td>same as native button&#39;s <code>type</code></td><td><code>enum</code> - <code>&#39;button&#39;| &#39;submit&#39;| &#39;reset&#39;</code></td><td>button</td></tr></tbody></table></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/button.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  __pageData,
  _sfc_main as default
};
