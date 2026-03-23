globalThis.__timing__.logStart('Load chunks/build/_id_-DvBzsIMZ');import { b as useRoute, a as __nuxt_component_0$1 } from './server.mjs';
import { computed, mergeProps, withCtx, openBlock, createBlock, createVNode, createTextVNode, defineComponent, createElementBlock, shallowRef, getCurrentInstance, provide, cloneVNode, h, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderList } from 'vue/server-renderer';
import { p as products } from './products-CvSk8sqT.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';

defineComponent({
  name: "ServerPlaceholder",
  render() {
    return createElementBlock("div");
  }
});
const clientOnlySymbol = /* @__PURE__ */ Symbol.for("nuxt:client-only");
defineComponent({
  name: "ClientOnly",
  inheritAttrs: false,
  props: ["fallback", "placeholder", "placeholderTag", "fallbackTag"],
  ...false,
  setup(props, { slots, attrs }) {
    const mounted = shallowRef(false);
    const vm = getCurrentInstance();
    if (vm) {
      vm._nuxtClientOnly = true;
    }
    provide(clientOnlySymbol, true);
    return () => {
      if (mounted.value) {
        const vnodes = slots.default?.();
        if (vnodes && vnodes.length === 1) {
          return [cloneVNode(vnodes[0], attrs)];
        }
        return vnodes;
      }
      const slot = slots.fallback || slots.placeholder;
      if (slot) {
        return h(slot);
      }
      const fallbackStr = props.fallback || props.placeholder || "";
      const fallbackTag = props.fallbackTag || props.placeholderTag || "span";
      return createElementBlock(fallbackTag, attrs, fallbackStr);
    };
  }
});
const _sfc_main = {
  __name: "[id]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const product = computed(() => {
      return products.find((p) => p.id === parseInt(route.params.id));
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "py-12 bg-dental-gray-light min-h-screen" }, _attrs))}><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "inline-flex items-center text-dental-secondary hover:text-dental-blue mb-8 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"${_scopeId}></path></svg> Back to Products `);
          } else {
            return [
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5 mr-2",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M10 19l-7-7m0 0l7-7m-7 7h18"
                })
              ])),
              createTextVNode(" Back to Products ")
            ];
          }
        }),
        _: 1
      }, _parent));
      if (product.value) {
        _push(`<div class="bg-white rounded-2xl shadow-sm overflow-hidden border border-primary-100"><div class="grid md:grid-cols-2"><div class="bg-gradient-to-br from-primary-50 to-primary-100 h-96 md:h-full flex items-center justify-center text-9xl p-12">${ssrInterpolate(product.value.image)}</div><div class="p-8 md:p-12"><div class="flex items-center gap-3 mb-4">`);
        if (product.value.badge) {
          _push(`<span class="${ssrRenderClass(["badge", product.value.badgeColor === "blue" ? "badge-blue" : "badge-sky"])}">${ssrInterpolate(product.value.badge)}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<span class="text-sm font-medium text-dental-secondary uppercase tracking-wider">${ssrInterpolate(product.value.brand)}</span></div><h1 class="font-heading text-4xl font-bold text-dental-blue-dark mb-2">${ssrInterpolate(product.value.name)}</h1><p class="text-dental-blue font-semibold text-2xl mb-6">${ssrInterpolate(product.value.price)}</p><p class="text-gray-600 leading-relaxed mb-8">${ssrInterpolate(product.value.description)}</p><div class="grid sm:grid-cols-2 gap-8 mb-8"><div><h3 class="font-semibold text-dental-text mb-4 flex items-center gap-2"><svg class="w-5 h-5 text-dental-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Key Features </h3><ul class="space-y-2"><!--[-->`);
        ssrRenderList(product.value.features, (feature) => {
          _push(`<li class="text-sm text-gray-600 flex items-start gap-2"><span class="text-dental-blue mt-0.5">•</span> ${ssrInterpolate(feature)}</li>`);
        });
        _push(`<!--]--></ul></div><div><h3 class="font-semibold text-dental-text mb-4 flex items-center gap-2"><svg class="w-5 h-5 text-dental-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg> Specifications </h3><dl class="space-y-2"><!--[-->`);
        ssrRenderList(product.value.specs, (value, key) => {
          _push(`<div class="text-sm flex"><dt class="font-medium text-gray-700 w-1/2">${ssrInterpolate(key)}:</dt><dd class="text-gray-600 w-1/2">${ssrInterpolate(value)}</dd></div>`);
        });
        _push(`<!--]--></dl></div></div><div class="pt-8 border-t border-gray-100 flex flex-col sm:flex-row gap-4">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/contact",
          class: "btn-primary text-center flex-1"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Inquire Now`);
            } else {
              return [
                createTextVNode("Inquire Now")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div></div></div>`);
      } else {
        _push(`<div class="text-center py-20"><h2 class="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "btn-primary"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Return to Catalog`);
            } else {
              return [
                createTextVNode("Return to Catalog")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      }
      _push(`</div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };;globalThis.__timing__.logEnd('Load chunks/build/_id_-DvBzsIMZ');
//# sourceMappingURL=_id_-DvBzsIMZ.mjs.map
