globalThis.__timing__.logStart('Load chunks/build/contact-C78OpXDr');import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { ref, reactive, useSSRContext } from 'vue';
import { _ as _export_sfc } from './server.mjs';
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
  __name: "contact",
  __ssrInlineRender: true,
  setup(__props) {
    const submitted = ref(false);
    const submitting = ref(false);
    const form = reactive({
      name: "",
      email: "",
      phone: "",
      subject: "",
      clinic: "",
      message: "",
      consent: false
    });
    const contactInfo = [
      { icon: "📍", label: "Our Address", value: "No. 12, Jalan Teknologi 3/4,<br>Taman Sains Selangor,<br>40150 Shah Alam, Selangor" },
      { icon: "📞", label: "Office Phone", value: "+603 1234 5678", link: "tel:+60312345678" },
      { icon: "📱", label: "Mobile / WhatsApp", value: "+6012 345 6789", link: "tel:+60123456789" },
      { icon: "📧", label: "Email", value: "info@dentapro.com.my", link: "mailto:info@dentapro.com.my", value2: "We reply within 1 business day" },
      { icon: "🕒", label: "Business Hours", value: "Mon–Fri: 9:00am – 6:00pm<br>Saturday: 9:00am – 1:00pm<br>Sunday: Closed" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-054fdd8a><section class="bg-hero-gradient py-20" data-v-054fdd8a><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" data-v-054fdd8a><span class="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/20" data-v-054fdd8a>Get in Touch</span><h1 class="font-heading text-5xl md:text-6xl font-bold text-white mb-4" data-v-054fdd8a> Contact <span class="text-dental-sky" data-v-054fdd8a>DentaPro</span></h1><p class="text-primary-100 text-xl max-w-xl mx-auto" data-v-054fdd8a> Have a question or need a quote? Our team is ready to help your practice succeed. </p></div></section><section class="py-20 bg-dental-gray-light" data-v-054fdd8a><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-v-054fdd8a><div class="grid lg:grid-cols-3 gap-10" data-v-054fdd8a><div class="lg:col-span-1 space-y-5" data-v-054fdd8a><!--[-->`);
      ssrRenderList(contactInfo, (info) => {
        _push(`<div class="card p-5 flex items-start gap-4" data-v-054fdd8a><div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" data-v-054fdd8a>${ssrInterpolate(info.icon)}</div><div data-v-054fdd8a><div class="font-semibold text-dental-text text-sm mb-1" data-v-054fdd8a>${ssrInterpolate(info.label)}</div>`);
        if (info.link) {
          _push(`<div data-v-054fdd8a><a${ssrRenderAttr("href", info.link)} class="text-dental-blue text-sm hover:underline" data-v-054fdd8a>${ssrInterpolate(info.value)}</a>`);
          if (info.value2) {
            _push(`<span class="block text-dental-secondary text-xs mt-0.5" data-v-054fdd8a>${ssrInterpolate(info.value2)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<div data-v-054fdd8a><p class="text-dental-secondary text-sm leading-relaxed" data-v-054fdd8a>${info.value ?? ""}</p></div>`);
        }
        _push(`</div></div>`);
      });
      _push(`<!--]--><a href="https://wa.me/60123456789" target="_blank" class="card p-5 flex items-center gap-4 hover:-translate-y-1 transition-all duration-300 bg-green-50 border-green-200 cursor-pointer" data-v-054fdd8a><div class="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0" data-v-054fdd8a><svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24" data-v-054fdd8a><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" data-v-054fdd8a></path></svg></div><div data-v-054fdd8a><div class="font-semibold text-green-800 text-sm" data-v-054fdd8a>WhatsApp Us Now</div><div class="text-green-600 text-xs" data-v-054fdd8a>Fastest response — usually within 1 hour</div></div></a></div><div class="lg:col-span-2" data-v-054fdd8a><div class="card p-8" data-v-054fdd8a><h2 class="font-heading text-2xl font-bold text-dental-blue-dark mb-6" data-v-054fdd8a>Send Us a Message</h2>`);
      if (submitted.value) {
        _push(`<div class="py-16 text-center" data-v-054fdd8a><div class="text-6xl mb-4" data-v-054fdd8a>✅</div><h3 class="font-heading text-2xl font-bold text-dental-blue-dark mb-2" data-v-054fdd8a>Message Sent!</h3><p class="text-dental-secondary mb-6" data-v-054fdd8a>Thank you for reaching out. Our team will get back to you within 1 business day.</p><button class="btn-outline" data-v-054fdd8a>Send Another Message</button></div>`);
      } else {
        _push(`<form class="space-y-5" data-v-054fdd8a><div class="grid sm:grid-cols-2 gap-5" data-v-054fdd8a><div data-v-054fdd8a><label class="block text-sm font-medium text-dental-text mb-2" data-v-054fdd8a>Full Name *</label><input${ssrRenderAttr("value", form.name)} type="text" required placeholder="Dr. Ahmad Rashid" class="input-field" data-v-054fdd8a></div><div data-v-054fdd8a><label class="block text-sm font-medium text-dental-text mb-2" data-v-054fdd8a>Email Address *</label><input${ssrRenderAttr("value", form.email)} type="email" required placeholder="doctor@clinic.com.my" class="input-field" data-v-054fdd8a></div></div><div class="grid sm:grid-cols-2 gap-5" data-v-054fdd8a><div data-v-054fdd8a><label class="block text-sm font-medium text-dental-text mb-2" data-v-054fdd8a>Phone Number</label><input${ssrRenderAttr("value", form.phone)} type="tel" placeholder="+60 12 345 6789" class="input-field" data-v-054fdd8a></div><div data-v-054fdd8a><label class="block text-sm font-medium text-dental-text mb-2" data-v-054fdd8a>Subject *</label><select required class="input-field" data-v-054fdd8a><option value="" disabled data-v-054fdd8a${ssrIncludeBooleanAttr(Array.isArray(form.subject) ? ssrLooseContain(form.subject, "") : ssrLooseEqual(form.subject, "")) ? " selected" : ""}>Select a subject</option><option data-v-054fdd8a${ssrIncludeBooleanAttr(Array.isArray(form.subject) ? ssrLooseContain(form.subject, null) : ssrLooseEqual(form.subject, null)) ? " selected" : ""}>Product Enquiry</option><option data-v-054fdd8a${ssrIncludeBooleanAttr(Array.isArray(form.subject) ? ssrLooseContain(form.subject, null) : ssrLooseEqual(form.subject, null)) ? " selected" : ""}>Request a Quote</option><option data-v-054fdd8a${ssrIncludeBooleanAttr(Array.isArray(form.subject) ? ssrLooseContain(form.subject, null) : ssrLooseEqual(form.subject, null)) ? " selected" : ""}>Equipment Service / Repair</option><option data-v-054fdd8a${ssrIncludeBooleanAttr(Array.isArray(form.subject) ? ssrLooseContain(form.subject, null) : ssrLooseEqual(form.subject, null)) ? " selected" : ""}>Clinic Setup Consultation</option><option data-v-054fdd8a${ssrIncludeBooleanAttr(Array.isArray(form.subject) ? ssrLooseContain(form.subject, null) : ssrLooseEqual(form.subject, null)) ? " selected" : ""}>Training &amp; Support</option><option data-v-054fdd8a${ssrIncludeBooleanAttr(Array.isArray(form.subject) ? ssrLooseContain(form.subject, null) : ssrLooseEqual(form.subject, null)) ? " selected" : ""}>General Enquiry</option></select></div></div><div data-v-054fdd8a><label class="block text-sm font-medium text-dental-text mb-2" data-v-054fdd8a>Clinic / Company Name</label><input${ssrRenderAttr("value", form.clinic)} type="text" placeholder="Klinik Pergigian ABC" class="input-field" data-v-054fdd8a></div><div data-v-054fdd8a><label class="block text-sm font-medium text-dental-text mb-2" data-v-054fdd8a>Message *</label><textarea required rows="5" placeholder="Tell us about your requirements, the equipment you&#39;re interested in, or any questions you have..." class="input-field resize-none" data-v-054fdd8a>${ssrInterpolate(form.message)}</textarea></div><div class="flex items-start gap-3" data-v-054fdd8a><input${ssrIncludeBooleanAttr(Array.isArray(form.consent) ? ssrLooseContain(form.consent, null) : form.consent) ? " checked" : ""} type="checkbox" required id="consent" class="mt-1 w-4 h-4 accent-dental-blue cursor-pointer" data-v-054fdd8a><label for="consent" class="text-dental-secondary text-sm leading-relaxed cursor-pointer" data-v-054fdd8a> I agree to DentaPro Malaysia&#39;s Privacy Policy and consent to being contacted regarding my enquiry. </label></div><button type="submit"${ssrIncludeBooleanAttr(submitting.value) ? " disabled" : ""} class="btn-primary w-full justify-center text-base py-4" data-v-054fdd8a>`);
        if (submitting.value) {
          _push(`<span data-v-054fdd8a>Sending...</span>`);
        } else {
          _push(`<span data-v-054fdd8a>Send Message</span>`);
        }
        if (!submitting.value) {
          _push(`<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" data-v-054fdd8a><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" data-v-054fdd8a></path></svg>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</button></form>`);
      }
      _push(`</div></div></div></div></section><section class="h-80 bg-primary-100 flex items-center justify-center relative overflow-hidden" data-v-054fdd8a><div class="absolute inset-0 bg-hero-gradient opacity-80" data-v-054fdd8a></div><div class="relative z-10 text-center text-white" data-v-054fdd8a><div class="text-5xl mb-3" data-v-054fdd8a>📍</div><p class="font-heading text-xl font-bold" data-v-054fdd8a>DentaPro Malaysia HQ</p><p class="text-primary-100" data-v-054fdd8a>No. 12, Jalan Teknologi 3/4, Taman Sains Selangor, 40150 Shah Alam, Selangor</p><a href="https://maps.google.com/?q=Shah+Alam+Selangor+Malaysia" target="_blank" class="inline-flex items-center gap-2 mt-4 bg-white text-dental-blue font-semibold px-5 py-2.5 rounded-xl hover:bg-primary-50 transition-colors duration-200 text-sm" data-v-054fdd8a> Open in Google Maps ↗ </a></div></section></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/contact.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const contact = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-054fdd8a"]]);

export { contact as default };;globalThis.__timing__.logEnd('Load chunks/build/contact-C78OpXDr');
//# sourceMappingURL=contact-C78OpXDr.mjs.map
