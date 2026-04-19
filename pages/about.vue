<template>
  <div class="section-pad">
    <section class="shell">
      <div class="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <span class="eyebrow-light">About Wise Heritage</span>
          <h1 class="headline mt-6 max-w-3xl">Built to make dental procurement feel precise, elegant, and genuinely supported.</h1>
          <p class="section-copy mt-6 max-w-2xl">
            Wise Heritage positions itself as the specialist layer between ambitious clinics and high-performance equipment. We focus on EMS systems, clinical planning, and after-sales service that stays close to the realities of treatment-room operations.
          </p>
        </div>
        <div class="surface-panel-dark p-8">
          <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-[#9fe0d1]">Showroom principles</p>
          <div class="mt-6 space-y-5">
            <div v-for="principle in principles" :key="principle.title">
              <h2 class="text-3xl">{{ principle.title }}</h2>
              <p class="mt-2 text-sm leading-7 text-white/66">{{ principle.copy }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="shell mt-16">
      <div class="grid gap-6 md:grid-cols-3">
        <div v-for="stat in stats" :key="stat.label" class="surface-panel p-6">
          <p class="font-heading text-5xl">{{ stat.value }}</p>
          <p class="mt-2 text-sm uppercase tracking-[0.24em] text-dental-blue">{{ stat.label }}</p>
          <p class="mt-3 text-sm leading-7 text-dental-secondary">{{ stat.copy }}</p>
        </div>
      </div>
    </section>

    <section class="shell mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p class="section-kicker">Our story</p>
        <h2 class="headline mt-4">From distributor to clinical partner.</h2>
      </div>
      <div class="space-y-6">
        <div v-for="chapter in story" :key="chapter.year" class="surface-panel p-6">
          <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-dental-blue">{{ chapter.year }}</p>
          <h3 class="mt-4 text-3xl">{{ chapter.title }}</h3>
          <p class="mt-3 text-sm leading-7 text-dental-secondary">{{ chapter.copy }}</p>
        </div>
      </div>
    </section>

    <section class="shell mt-16">
      <div class="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p class="section-kicker">Leadership</p>
          <h2 class="headline mt-3">A team spanning sales, service, and project delivery.</h2>
        </div>
        <NuxtLink to="/contact" class="line-link">Meet the team via enquiry →</NuxtLink>
      </div>
      <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div v-for="member in team" :key="member.name" class="surface-panel p-6">
          <div class="flex h-14 w-14 items-center justify-center rounded-full bg-dental-blue-dark text-lg font-bold text-white">{{ member.avatar }}</div>
          <h3 class="mt-6 text-3xl">{{ member.name }}</h3>
          <p class="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-dental-blue">{{ member.role }}</p>
          <p class="mt-4 text-sm leading-7 text-dental-secondary">{{ member.bio }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useSeoMeta } from '#imports'

const principles = [
  { title: 'Clinical clarity', copy: 'Every product conversation should connect back to workflow, room usage, and operator confidence.' },
  { title: 'Service proximity', copy: 'A premium sale is incomplete without install planning, handover, and realistic support pathways.' },
  { title: 'Calm authority', copy: 'Our brand language aims to feel specialist and assured rather than loud, generic, or trade-show noisy.' },
]

const stats = [
  { value: '20+', label: 'Years', copy: 'Supporting clinics, project teams, and service coordination across Malaysia.' },
  { value: '500+', label: 'Partner clinics', copy: 'Private and specialist practices that rely on us for system sourcing and aftercare.' },
  { value: 'EMS', label: 'Signature focus', copy: 'A dedicated emphasis on guided biofilm therapy systems and hygiene-room upgrades.' },
]

const story = [
  { year: '2003', title: 'Started with field-level clinic support', copy: 'The company began by helping practices source dependable equipment with more personal guidance than large catalog resellers offered.' },
  { year: '2016', title: 'Expanded into service-led installations', copy: 'The business evolved from supply-only procurement into planning, delivery coordination, and technical follow-through.' },
  { year: 'Today', title: 'Positioning as an EMS-forward showroom', copy: 'The current identity focuses on premium prophylaxis, curated equipment systems, and cleaner digital access for enquiries and support.' },
]

const team = [
  { avatar: 'ST', name: 'Samuel Tan', role: 'Founder & Managing Director', bio: 'Shapes long-term partnerships with clinics and supplier brands while guiding the company’s specialist positioning.' },
  { avatar: 'MY', name: 'Mei Ying Lee', role: 'Operations Lead', bio: 'Coordinates procurement, scheduling, and the behind-the-scenes flow that keeps projects on time.' },
  { avatar: 'AH', name: 'Ahmad Hafizi', role: 'Technical Services Head', bio: 'Leads installation, preventive maintenance, and service escalation across key equipment categories.' },
  { avatar: 'PK', name: 'Priya Krishnan', role: 'Commercial Director', bio: 'Works with clinics on quotations, fit-out planning, and product matching based on room and workflow needs.' },
]

useSeoMeta({
  title: 'About',
  description: 'Learn how Wise Heritage supports Malaysian clinics with EMS-focused dental equipment, project planning, and after-sales service.',
})
</script>
