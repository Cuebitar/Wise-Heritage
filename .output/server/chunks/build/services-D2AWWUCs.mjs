globalThis.__timing__.logStart('Load chunks/build/services-D2AWWUCs');import { a as __nuxt_component_0$1 } from './server.mjs';
import { unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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

const services = [
  {
    id: 1,
    icon: "🔧",
    title: "Equipment Installation",
    description: "Professional on-site installation of all dental equipment by our certified technicians. We handle everything from dental chairs to complex imaging systems, ensuring your clinic is operational quickly.",
    features: ["Certified technicians", "Full wiring & plumbing", "Operator training included", "Post-install inspection", "Same-day commissioning"]
  },
  {
    id: 2,
    icon: "🛠️",
    title: "Maintenance & Repair",
    description: "Scheduled preventive maintenance and emergency repair services to keep your equipment running at peak performance. We service all major dental equipment brands.",
    features: ["Annual service contracts", "Emergency 24h response", "Genuine spare parts", "All brands serviced", "MOH compliance checks"]
  },
  {
    id: 3,
    icon: "📚",
    title: "Operator Training",
    description: "Comprehensive training programs for dentists, dental nurses, and support staff on the correct use, maintenance, and troubleshooting of all dental equipment.",
    features: ["On-site or virtual", "CPD-accredited courses", "Equipment-specific manuals", "Group or individual", "Refresher training available"]
  },
  {
    id: 4,
    icon: "🛡️",
    title: "Warranty & Support",
    description: "Extended warranty programs and priority support contracts to safeguard your equipment investment. All DentaPro products include manufacturer warranty plus extended coverage options.",
    features: ["Up to 5-year coverage", "Parts & labor included", "Priority response SLA", "Loan equipment provided", "Online support portal"]
  },
  {
    id: 5,
    icon: "🏗️",
    title: "Clinic Design & Fit-Out",
    description: "Full clinic design and fit-out service for new or renovating dental practices. Our team works with your architect to optimize layout, cabinetry, plumbing, and equipment placement.",
    features: ["Space planning", "3D floor plan rendering", "Cabinetry & furniture", "Plumbing & electrical", "Turnkey handover"]
  },
  {
    id: 6,
    icon: "📦",
    title: "Consumables Supply",
    description: "Regular supply of dental consumables, PPE, and clinic essentials. Set up a subscription delivery or order on-demand through our online portal or dedicated account manager.",
    features: ["Subscription delivery", "PPE & infection control", "Impression materials", "Composite & bonding", "Fast nationwide shipping"]
  }
];
const _sfc_main = {
  __name: "services",
  __ssrInlineRender: true,
  setup(__props) {
    const processSteps = [
      { icon: "📞", title: "Contact Us", desc: "Call, WhatsApp, or fill in our online enquiry form." },
      { icon: "📋", title: "Assessment", desc: "Our team assesses your needs and provides recommendations." },
      { icon: "📄", title: "Quotation", desc: "Receive a detailed, transparent quote with no hidden costs." },
      { icon: "✅", title: "Delivery & Setup", desc: "Equipment delivered, installed, and commissioned by our technicians." }
    ];
    const malaysiaStates = [
      "Selangor",
      "Kuala Lumpur",
      "Putrajaya",
      "Johor",
      "Perak",
      "Penang",
      "Kelantan",
      "Terengganu",
      "Pahang",
      "Negeri Sembilan",
      "Melaka",
      "Kedah",
      "Perlis",
      "Sabah",
      "Sarawak",
      "Labuan"
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="bg-hero-gradient py-20"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><span class="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/20">What We Offer</span><h1 class="font-heading text-5xl md:text-6xl font-bold text-white mb-4"> Comprehensive<br><span class="text-dental-sky">Dental Services</span></h1><p class="text-primary-100 text-xl max-w-2xl mx-auto"> Beyond supplying equipment — we support your entire clinic journey from setup to long-term maintenance. </p></div></section><section class="py-20 bg-dental-gray-light"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8"><!--[-->`);
      ssrRenderList(unref(services), (service, i) => {
        _push(`<div class="card p-8 hover:-translate-y-2 transition-all duration-300 group"><div class="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300">${ssrInterpolate(service.icon)}</div><h3 class="font-heading text-xl font-bold text-dental-blue-dark mb-3">${ssrInterpolate(service.title)}</h3><p class="text-dental-secondary text-sm leading-relaxed mb-5">${ssrInterpolate(service.description)}</p><ul class="space-y-2"><!--[-->`);
        ssrRenderList(service.features, (f) => {
          _push(`<li class="flex items-center gap-2 text-xs text-dental-secondary"><svg class="w-4 h-4 text-dental-blue flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg> ${ssrInterpolate(f)}</li>`);
        });
        _push(`<!--]--></ul></div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-20 bg-white"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-14"><span class="badge-blue mb-3 inline-block">How It Works</span><h2 class="section-title">Our Service Process</h2></div><div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative"><div class="hidden lg:block absolute top-10 left-[calc(12.5%+16px)] right-[calc(12.5%+16px)] h-0.5 bg-primary-200 z-0"></div><!--[-->`);
      ssrRenderList(processSteps, (step, i) => {
        _push(`<div class="relative z-10 text-center"><div class="w-20 h-20 mx-auto bg-hero-gradient rounded-full flex items-center justify-center text-2xl shadow-btn mb-4">${ssrInterpolate(step.icon)}</div><div class="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border-2 border-dental-blue rounded-full flex items-center justify-center text-dental-blue text-xs font-bold">${ssrInterpolate(i + 1)}</div><h4 class="font-semibold text-dental-text mb-2">${ssrInterpolate(step.title)}</h4><p class="text-dental-secondary text-xs">${ssrInterpolate(step.desc)}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-20 bg-hero-gradient"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><h2 class="font-heading text-4xl font-bold text-white mb-4">We Serve All of Malaysia</h2><p class="text-primary-100 text-lg">Our service network covers all 13 states and 3 federal territories.</p></div><div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"><!--[-->`);
      ssrRenderList(malaysiaStates, (state) => {
        _push(`<div class="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-center text-white text-sm font-medium hover:bg-white/20 transition-colors duration-200">${ssrInterpolate(state)}</div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-16 bg-white"><div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 class="section-title mb-4">Need a Service Quote?</h2><p class="section-sub mb-8">Get in touch and our service team will respond within 24 hours.</p><div class="flex flex-wrap gap-4 justify-center">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Contact Us`);
          } else {
            return [
              createTextVNode("Contact Us")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<a href="tel:+60312345678" class="btn-outline">📞 Call +603 1234 5678</a></div></div></section></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };;globalThis.__timing__.logEnd('Load chunks/build/services-D2AWWUCs');
//# sourceMappingURL=services-D2AWWUCs.mjs.map
