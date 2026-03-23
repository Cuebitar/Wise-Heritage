globalThis.__timing__.logStart('Load chunks/build/index-v4Dn9HEe');import { a as __nuxt_component_0$1 } from './server.mjs';
import { ref, computed, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderList, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrInterpolate, ssrRenderClass, ssrRenderComponent } from 'vue/server-renderer';
import { p as products, c as categories } from './products-CvSk8sqT.mjs';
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

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const searchQuery = ref("");
    const selectedCategory = ref("All");
    const filteredProducts = computed(() => {
      let list = products;
      if (selectedCategory.value !== "All") {
        list = list.filter((p) => p.category === selectedCategory.value);
      }
      if (searchQuery.value.trim()) {
        const q = searchQuery.value.toLowerCase();
        list = list.filter(
          (p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
        );
      }
      return list;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="bg-hero-gradient py-20"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><span class="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/20">Product Catalog</span><h1 class="font-heading text-5xl font-bold text-white mb-4">Our Products</h1><p class="text-primary-100 text-xl max-w-xl mx-auto">Browse our complete range of professional dental equipment and supplies.</p></div></section><section class="py-12 bg-dental-gray-light min-h-screen"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex flex-col md:flex-row gap-4 mb-8"><div class="relative flex-1"><svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dental-secondary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35"></path></svg><input${ssrRenderAttr("value", searchQuery.value)} type="text" placeholder="Search products, brands, categories..." class="input-field pl-12"></div><select class="input-field md:w-64"><!--[-->`);
      ssrRenderList(unref(categories), (cat) => {
        _push(`<option${ssrRenderAttr("value", cat)}${ssrIncludeBooleanAttr(Array.isArray(selectedCategory.value) ? ssrLooseContain(selectedCategory.value, cat) : ssrLooseEqual(selectedCategory.value, cat)) ? " selected" : ""}>${ssrInterpolate(cat)}</option>`);
      });
      _push(`<!--]--></select></div><div class="flex flex-wrap gap-2 mb-8"><!--[-->`);
      ssrRenderList(unref(categories), (cat) => {
        _push(`<button class="${ssrRenderClass([
          "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
          selectedCategory.value === cat ? "bg-dental-blue text-white shadow-btn" : "bg-white text-dental-secondary hover:text-dental-blue border border-primary-200 hover:border-dental-blue"
        ])}">${ssrInterpolate(cat)}</button>`);
      });
      _push(`<!--]--></div><p class="text-dental-secondary text-sm mb-6"> Showing <span class="font-semibold text-dental-blue">${ssrInterpolate(filteredProducts.value.length)}</span> products `);
      if (selectedCategory.value !== "All") {
        _push(`<span> in <strong>${ssrInterpolate(selectedCategory.value)}</strong></span>`);
      } else {
        _push(`<!---->`);
      }
      if (searchQuery.value) {
        _push(`<span> matching &quot;<strong>${ssrInterpolate(searchQuery.value)}</strong>&quot;</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</p>`);
      if (filteredProducts.value.length) {
        _push(`<div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"><!--[-->`);
        ssrRenderList(filteredProducts.value, (product) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: product.id,
            to: `/products/${product.id}`,
            class: "card overflow-hidden group hover:-translate-y-1 transition-all duration-300"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="bg-gradient-to-br from-primary-50 to-primary-100 h-44 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500"${_scopeId}>${ssrInterpolate(product.image)}</div><div class="p-5"${_scopeId}><div class="flex items-center justify-between mb-2"${_scopeId}>`);
                if (product.badge) {
                  _push2(`<span class="${ssrRenderClass(["badge", product.badgeColor === "blue" ? "badge-blue" : "badge-sky"])}"${_scopeId}>${ssrInterpolate(product.badge)}</span>`);
                } else {
                  _push2(`<span${_scopeId}></span>`);
                }
                _push2(`<span class="text-xs text-dental-secondary font-medium"${_scopeId}>${ssrInterpolate(product.brand)}</span></div><h3 class="font-semibold text-dental-text text-sm leading-tight mb-1 group-hover:text-dental-blue transition-colors"${_scopeId}>${ssrInterpolate(product.name)}</h3><p class="text-xs text-dental-secondary mb-3"${_scopeId}>${ssrInterpolate(product.category)}</p><div class="flex items-center justify-between"${_scopeId}><span class="text-dental-blue font-bold text-sm"${_scopeId}>${ssrInterpolate(product.price)}</span><span class="text-dental-blue opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs font-medium"${_scopeId}>View Details →</span></div></div>`);
              } else {
                return [
                  createVNode("div", { class: "bg-gradient-to-br from-primary-50 to-primary-100 h-44 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500" }, toDisplayString(product.image), 1),
                  createVNode("div", { class: "p-5" }, [
                    createVNode("div", { class: "flex items-center justify-between mb-2" }, [
                      product.badge ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: ["badge", product.badgeColor === "blue" ? "badge-blue" : "badge-sky"]
                      }, toDisplayString(product.badge), 3)) : (openBlock(), createBlock("span", { key: 1 })),
                      createVNode("span", { class: "text-xs text-dental-secondary font-medium" }, toDisplayString(product.brand), 1)
                    ]),
                    createVNode("h3", { class: "font-semibold text-dental-text text-sm leading-tight mb-1 group-hover:text-dental-blue transition-colors" }, toDisplayString(product.name), 1),
                    createVNode("p", { class: "text-xs text-dental-secondary mb-3" }, toDisplayString(product.category), 1),
                    createVNode("div", { class: "flex items-center justify-between" }, [
                      createVNode("span", { class: "text-dental-blue font-bold text-sm" }, toDisplayString(product.price), 1),
                      createVNode("span", { class: "text-dental-blue opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs font-medium" }, "View Details →")
                    ])
                  ])
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div class="text-center py-20"><div class="text-6xl mb-4">🔍</div><h3 class="font-heading text-2xl font-bold text-dental-blue-dark mb-2">No products found</h3><p class="text-dental-secondary mb-6">Try adjusting your search or filter criteria.</p><button class="btn-primary">Clear Filters</button></div>`);
      }
      _push(`</div></section><section class="py-14 bg-white"><div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 class="section-title mb-4">Can&#39;t Find What You Need?</h2><p class="section-sub mb-8">We carry many more products from our supplier network. Contact us and our team will help you source the right equipment.</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Contact Our Team`);
          } else {
            return [
              createTextVNode("Contact Our Team")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></section></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };;globalThis.__timing__.logEnd('Load chunks/build/index-v4Dn9HEe');
//# sourceMappingURL=index-v4Dn9HEe.mjs.map
