import type { BlogPost } from '~/types/blog'

export const blogPosts: BlogPost[] = [
  {
    id: 'guided-biofilm-therapy-malaysia',
    title: 'Why Guided Biofilm Therapy is becoming the benchmark for modern hygiene rooms',
    slug: 'guided-biofilm-therapy-malaysia',
    author: 'Clinical Applications Team',
    summary:
      'Clinics are rethinking prophylaxis around patient comfort, powder precision, and workflow consistency. Here is where EMS systems fit.',
    content: `## Patients feel the difference first

Guided Biofilm Therapy reframes hygiene from a harsh maintenance step into a calmer, more precise appointment. The change is often felt immediately in reduced sensitivity and a more polished overall patient experience.

## The room becomes easier to standardise

When powder delivery, irrigation, and scaling workflows are unified, training becomes cleaner and handoffs become easier. That matters when multiple clinicians rotate across the same room.

## Procurement decisions should include support, not just hardware

The most successful installations pair the system with onboarding, consumable planning, and after-sales service so the room stays productive after launch day.`,
    coverImageUrl: '/images/blog/hero-dental-chair.png',
    tags: ['Clinical Insight', 'EMS', 'Prophylaxis'],
    type: 'product-feature',
    linkedProductIds: ['airflow-prophylaxis-master', 'piezocare-ultrasonic-scaler'],
    isPublished: true,
    publishedAt: new Date('2026-03-12'),
    updatedAt: new Date('2026-03-12'),
  },

  {
    id: 'how-to-plan-a-new-dental-operatory',
    title: 'How to plan a new operatory without creating bottlenecks six months later',
    slug: 'how-to-plan-a-new-dental-operatory',
    author: 'Projects Desk',
    summary:
      'A good equipment list is only half the job. The room has to flow for clinicians, assistants, sterilisation pathways, and future upgrades.',
    content: `## Map movement before you pick hardware

The chair, cart, imaging access, and sterilisation route all need enough room to avoid collisions and awkward reaches. Space planning done early saves expensive retrofits later.

## Power and service points are part of the design language

Beautiful rooms still fail if maintenance access is poor. Plan clean cable runs, service clearances, and drainage points before cabinetry is finalised.

## Choose systems that can scale with the practice

A room built for today alone ages quickly. Flexible delivery units, compatible imaging pathways, and strong distributor support create a much longer runway.`,
    coverImageUrl: '/images/blog/thumb-clinic-interior.png',
    tags: ['Planning', 'Fit-Out'],
    type: 'article',
    linkedProductIds: [],
    isPublished: true,
    publishedAt: new Date('2026-02-03'),
    updatedAt: new Date('2026-02-03'),
  },

  {
    id: 'equipment-service-contracts-explained',
    title: 'What a strong dental equipment service contract should actually include',
    slug: 'equipment-service-contracts-explained',
    author: 'Technical Services',
    summary:
      'Not all maintenance plans are equal. Response commitments, loaner options, and spare-part access have a direct effect on clinic downtime.',
    content: `## Response time should be clear, not implied

If a clinic depends on one key system, every hour matters. Service agreements should specify support windows, escalation paths, and whether remote troubleshooting is included.

## Consumables and wear items need planning too

A contract works better when it anticipates powder, tips, seals, and replacement cycles rather than treating them as separate emergencies.

## Documentation keeps compliance easier

Maintenance logs, calibration records, and service reports make audits and internal QA much easier for practice managers.`,
    coverImageUrl: '/images/blog/thumb-instruments.png',
    tags: ['Service', 'After-Sales'],
    type: 'article',
    linkedProductIds: [],
    isPublished: true,
    publishedAt: new Date('2026-01-21'),
    updatedAt: new Date('2026-01-21'),
  },
]
