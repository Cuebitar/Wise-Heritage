globalThis.__timing__.logStart('Load chunks/build/index-DNsuCLqf');import { a as __nuxt_component_0$1 } from './server.mjs';
import { withCtx, createVNode, openBlock, createBlock, createTextVNode, toDisplayString, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate } from 'vue/server-renderer';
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

const testimonials = [
  {
    id: 1,
    name: "Dr. Lim Wei Xian",
    clinic: "Klinik Pergigian LWX, Petaling Jaya",
    rating: 5,
    text: "DentaPro has been our go-to supplier for over 8 years. The quality of their dental chairs and units is exceptional, and their after-sales service is unmatched. Highly recommended for any dental practice in Malaysia.",
    avatar: "L"
  },
  {
    id: 2,
    name: "Dr. Nur Aisyah Binti Razak",
    clinic: "Pusat Pergigian An-Nur, Johor Bahru",
    rating: 5,
    text: "We recently upgraded our X-ray system with DentaPro's PanoXray CBCT unit. The team was professional throughout the installation and training. The image quality is far superior to our old system.",
    avatar: "N"
  },
  {
    id: 3,
    name: "Dr. Rajkumar Suppiah",
    clinic: "Raj Dental Specialist Clinic, Ipoh",
    rating: 5,
    text: "Excellent range of products at competitive prices. The sterilization equipment we purchased meets all MOH requirements. DentaPro's technical team is always responsive and helpful.",
    avatar: "R"
  },
  {
    id: 4,
    name: "Dr. Tan Siew Ling",
    clinic: "SmilePlus Dental Centre, Penang",
    rating: 5,
    text: "We fitted out our entire new clinic with DentaPro equipment. From dental chairs to compressors, everything was delivered on time and installed perfectly. Our patients love the modern setup.",
    avatar: "T"
  },
  {
    id: 5,
    name: "Dr. Ahmad Fauzi Bin Hassan",
    clinic: "Klinik Gigi Fauzi, Kota Kinabalu",
    rating: 5,
    text: "Even here in Sabah, DentaPro's service is top-notch. Their logistics team ensured our equipment arrived safely, and the warranty support has been excellent. A truly national dental supplier.",
    avatar: "A"
  },
  {
    id: 6,
    name: "Dr. Priya Krishnamurthy",
    clinic: "Prime Dental Specialist, Subang Jaya",
    rating: 5,
    text: "The air turbine handpieces from DentaPro are outstanding — quiet, precise, and durable. Their knowledgeable sales team helped us choose exactly the right equipment for our specialty practice.",
    avatar: "P"
  }
];
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const heroCards = [
      { icon: "🦷", title: "Dental Chairs", desc: "Ergonomic & motorized" },
      { icon: "🔭", title: "CBCT Imaging", desc: "3D cone beam CT" },
      { icon: "🧪", title: "Sterilization", desc: "Class B autoclaves" },
      { icon: "🔧", title: "Handpieces", desc: "High & low speed" }
    ];
    const stats = [
      { value: "20+", label: "Years of Experience" },
      { value: "500+", label: "Satisfied Clinics" },
      { value: "1,000+", label: "Products Available" },
      { value: "13", label: "States Covered" }
    ];
    const featuredCategories = [
      { icon: "🦷", name: "Dental Chairs", count: 15 },
      { icon: "⚙️", name: "Dental Units", count: 12 },
      { icon: "🔭", name: "X-Ray & Imaging", count: 20 },
      { icon: "🧪", name: "Sterilization", count: 18 },
      { icon: "🔧", name: "Handpieces", count: 35 },
      { icon: "💎", name: "Scalers", count: 14 },
      { icon: "💨", name: "Compressors", count: 10 },
      { icon: "📷", name: "Cameras", count: 8 }
    ];
    const featuredProducts = products.slice(0, 4);
    const whyUs = [
      { icon: "🏅", title: "MDA Registered", desc: "All products certified by Malaysia Medical Device Authority. We comply fully with medical device regulations." },
      { icon: "🚚", title: "Nationwide Delivery", desc: "Fast, insured delivery to all 13 states and federal territories. White-glove installation service available." },
      { icon: "🔧", title: "After-Sales Support", desc: "On-site maintenance, 24-hour emergency repair, and annual service contracts to keep your practice running." },
      { icon: "💰", title: "Competitive Pricing", desc: "Direct importer pricing with flexible payment terms, hire-purchase, and leasing options available." },
      { icon: "🤝", title: "Trusted Brands", desc: "Authorized dealer for KaVo, NSK, Sirona, Planmeca, W&H, EMS and more top dental equipment brands." },
      { icon: "📚", title: "Training Included", desc: "Comprehensive operator training and CPD-accredited courses for every product we supply." }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="relative min-h-[92vh] flex items-center bg-hero-gradient overflow-hidden"><div class="absolute inset-0 overflow-hidden pointer-events-none"><div class="absolute -top-32 -right-32 w-96 h-96 bg-white/5 rounded-full"></div><div class="absolute top-1/2 -right-16 w-64 h-64 bg-white/5 rounded-full"></div><div class="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full"></div><div class="absolute top-20 left-1/3 w-32 h-32 bg-dental-sky/20 rounded-full animate-pulse-slow"></div></div><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10"><div class="grid lg:grid-cols-2 gap-16 items-center"><div class="animate-fade-up"><div class="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-medium px-4 py-2 rounded-full mb-6 backdrop-blur-sm border border-white/20"><span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> Malaysia&#39;s #1 Dental Equipment Supplier </div><h1 class="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-6"> Equipping the <span class="block text-dental-sky">Future of Dentistry</span></h1><p class="text-primary-100 text-xl leading-relaxed mb-10 max-w-lg"> Premium dental equipment, supplies, and services trusted by over 500 dental practices across Malaysia since 2003. MDA registered. ISO 9001:2015 certified. </p><div class="flex flex-wrap gap-4">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "btn-white shadow-lg"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>Browse Products</span><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"${_scopeId}></path></svg>`);
          } else {
            return [
              createVNode("span", null, "Browse Products"),
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  d: "M17 8l4 4m0 0l-4 4m4-4H3"
                })
              ]))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-6 py-3 rounded-xl hover:bg-white hover:text-dental-blue active:scale-95 transition-all duration-200"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Get a Free Quote `);
          } else {
            return [
              createTextVNode(" Get a Free Quote ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="hidden lg:grid grid-cols-2 gap-4 animate-fade-up animate-delay-200"><!--[-->`);
      ssrRenderList(heroCards, (card, i) => {
        _push(`<div class="${ssrRenderClass(["card p-6 flex flex-col items-center text-center"])}"><div class="text-4xl mb-3">${ssrInterpolate(card.icon)}</div><h3 class="font-heading font-bold text-dental-blue text-lg leading-tight mb-1">${ssrInterpolate(card.title)}</h3><p class="text-dental-secondary text-sm">${ssrInterpolate(card.desc)}</p></div>`);
      });
      _push(`<!--]--></div></div></div><div class="absolute bottom-0 left-0 right-0"><svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" class="w-full h-16"><path d="M0 80H1440V40C1200 0 960 80 720 40C480 0 240 80 0 40V80Z" fill="white"></path></svg></div></section><section class="py-10 bg-white"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-2 md:grid-cols-4 gap-6"><!--[-->`);
      ssrRenderList(stats, (stat) => {
        _push(`<div class="text-center"><div class="font-heading text-4xl font-bold text-dental-blue mb-1">${ssrInterpolate(stat.value)}</div><div class="text-dental-secondary text-sm font-medium">${ssrInterpolate(stat.label)}</div></div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-20 bg-dental-gray-light"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><span class="badge-blue mb-3 inline-block">Our Range</span><h2 class="section-title mb-4">Complete Dental Equipment Solutions</h2><p class="section-sub max-w-2xl mx-auto">Everything your dental practice needs — from treatment chairs to imaging systems — all under one roof.</p></div><div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"><!--[-->`);
      ssrRenderList(featuredCategories, (cat) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: cat.name,
          to: "/products",
          class: "card p-6 flex flex-col items-center text-center gap-4 group cursor-pointer hover:-translate-y-1 transition-all duration-300"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300"${_scopeId}>${ssrInterpolate(cat.icon)}</div><div${_scopeId}><h3 class="font-semibold text-dental-text group-hover:text-dental-blue transition-colors duration-200 text-sm font-medium"${_scopeId}>${ssrInterpolate(cat.name)}</h3><p class="text-dental-secondary text-xs mt-1"${_scopeId}>${ssrInterpolate(cat.count)}+ items</p></div>`);
            } else {
              return [
                createVNode("div", { class: "w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300" }, toDisplayString(cat.icon), 1),
                createVNode("div", null, [
                  createVNode("h3", { class: "font-semibold text-dental-text group-hover:text-dental-blue transition-colors duration-200 text-sm font-medium" }, toDisplayString(cat.name), 1),
                  createVNode("p", { class: "text-dental-secondary text-xs mt-1" }, toDisplayString(cat.count) + "+ items", 1)
                ])
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div></section><section class="py-20 bg-white"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"><div><span class="badge-blue mb-3 inline-block">Featured</span><h2 class="section-title">Top Products</h2></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "btn-outline text-sm"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` View All Products <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"${_scopeId}></path></svg>`);
          } else {
            return [
              createTextVNode(" View All Products "),
              (openBlock(), createBlock("svg", {
                class: "w-4 h-4",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  d: "M17 8l4 4m0 0l-4 4m4-4H3"
                })
              ]))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"><!--[-->`);
      ssrRenderList(unref(featuredProducts), (product) => {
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
                _push2(`<span class="badge badge-blue opacity-0"${_scopeId}>_</span>`);
              }
              _push2(`<span class="text-xs text-dental-secondary"${_scopeId}>${ssrInterpolate(product.brand)}</span></div><h3 class="font-semibold text-dental-text text-sm leading-tight mb-1 group-hover:text-dental-blue transition-colors"${_scopeId}>${ssrInterpolate(product.name)}</h3><p class="text-xs text-dental-secondary mb-3"${_scopeId}>${ssrInterpolate(product.category)}</p><p class="text-dental-blue font-bold text-sm"${_scopeId}>${ssrInterpolate(product.price)}</p></div>`);
            } else {
              return [
                createVNode("div", { class: "bg-gradient-to-br from-primary-50 to-primary-100 h-44 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500" }, toDisplayString(product.image), 1),
                createVNode("div", { class: "p-5" }, [
                  createVNode("div", { class: "flex items-center justify-between mb-2" }, [
                    product.badge ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: ["badge", product.badgeColor === "blue" ? "badge-blue" : "badge-sky"]
                    }, toDisplayString(product.badge), 3)) : (openBlock(), createBlock("span", {
                      key: 1,
                      class: "badge badge-blue opacity-0"
                    }, "_")),
                    createVNode("span", { class: "text-xs text-dental-secondary" }, toDisplayString(product.brand), 1)
                  ]),
                  createVNode("h3", { class: "font-semibold text-dental-text text-sm leading-tight mb-1 group-hover:text-dental-blue transition-colors" }, toDisplayString(product.name), 1),
                  createVNode("p", { class: "text-xs text-dental-secondary mb-3" }, toDisplayString(product.category), 1),
                  createVNode("p", { class: "text-dental-blue font-bold text-sm" }, toDisplayString(product.price), 1)
                ])
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div></section><section class="py-20 bg-hero-gradient"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-14"><span class="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-medium px-4 py-2 rounded-full mb-4 border border-white/20">Why DentaPro</span><h2 class="font-heading text-4xl font-bold text-white mb-4">Why Choose Us?</h2><p class="text-primary-100 text-lg max-w-2xl mx-auto">We combine expertise, quality, and service to help Malaysian dental practices thrive.</p></div><div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"><!--[-->`);
      ssrRenderList(whyUs, (reason) => {
        _push(`<div class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300"><div class="text-3xl mb-4">${ssrInterpolate(reason.icon)}</div><h3 class="font-heading font-bold text-white text-xl mb-2">${ssrInterpolate(reason.title)}</h3><p class="text-primary-100 text-sm leading-relaxed">${ssrInterpolate(reason.desc)}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-20 bg-dental-gray-light"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><span class="badge-blue mb-3 inline-block">Testimonials</span><h2 class="section-title mb-4">Trusted by Malaysian Dentists</h2><p class="section-sub max-w-xl mx-auto">What our customers say about DentaPro equipment and services.</p></div><div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6"><!--[-->`);
      ssrRenderList(unref(testimonials), (t) => {
        _push(`<div class="card p-6"><div class="flex gap-1 mb-4"><!--[-->`);
        ssrRenderList(5, (s) => {
          _push(`<svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>`);
        });
        _push(`<!--]--></div><p class="text-dental-secondary text-sm leading-relaxed mb-5 italic">&quot;${ssrInterpolate(t.text)}&quot;</p><div class="flex items-center gap-3"><div class="w-10 h-10 bg-dental-blue rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">${ssrInterpolate(t.avatar)}</div><div><div class="font-semibold text-dental-text text-sm">${ssrInterpolate(t.name)}</div><div class="text-dental-secondary text-xs">${ssrInterpolate(t.clinic)}</div></div></div></div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-16 bg-white"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="bg-hero-gradient rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"><div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div><div class="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div><div class="relative z-10"><h2 class="font-heading text-4xl md:text-5xl font-bold text-white mb-4">Ready to Upgrade<br>Your Practice?</h2><p class="text-primary-100 text-lg mb-8 max-w-xl mx-auto"> Get a personalised quote for your clinic. Our experts will help you choose the right equipment within your budget. </p><div class="flex flex-wrap gap-4 justify-center">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Get a Free Quote `);
          } else {
            return [
              createTextVNode(" Get a Free Quote ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<a href="https://wa.me/60123456789" target="_blank" class="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-6 py-3 rounded-xl hover:bg-white hover:text-dental-blue active:scale-95 transition-all duration-200"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path></svg> WhatsApp Us </a></div></div></div></div></section></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };;globalThis.__timing__.logEnd('Load chunks/build/index-DNsuCLqf');
//# sourceMappingURL=index-DNsuCLqf.mjs.map
