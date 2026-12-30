<template>
  <section class="shell mt-10">
    <div v-if="loading" class="surface-panel py-12 text-center text-sm text-dental-secondary">
      Loading enquiries...
    </div>

    <template v-else>
      <!-- Filter bar -->
      <div class="mb-6 space-y-4">
        <div class="flex flex-wrap gap-3">
          <!-- Search -->
          <div class="relative min-w-[200px] flex-1 sm:max-w-sm">
            <label for="enquiry-search" class="sr-only">Search enquiries</label>
            <input
              id="enquiry-search"
              v-model="searchQuery"
              class="input-field pl-10"
              placeholder="Search name, email, clinic..."
            />
            <svg
              class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dental-secondary"
              fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.3-4.3" />
            </svg>
          </div>

          <!-- Subject filter -->
          <label for="enquiry-subject-filter" class="sr-only">Filter by enquiry type</label>
          <select id="enquiry-subject-filter" v-model="filterSubject" class="filter-select">
            <option value="">All enquiry types</option>
            <option v-for="s in subjectOptions" :key="s" :value="s">{{ s }}</option>
          </select>
        </div>

        <!-- Status pills -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="pill in STATUS_OPTIONS"
            :key="pill.value"
            type="button"
            class="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] transition duration-200"
            :class="filterStatus === pill.value
              ? 'bg-dental-blue-dark text-white border-dental-blue-dark'
              : 'border-[rgba(19,54,74,0.14)] bg-white/70 text-dental-secondary hover:border-[rgba(19,54,74,0.28)]'"
            @click="filterStatus = pill.value"
          >
            {{ pill.label }}
            <span
              class="inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full px-1 text-[10px]"
              :class="filterStatus === pill.value ? 'bg-white/20 text-white' : 'bg-[rgba(19,54,74,0.08)] text-dental-secondary'"
            >
              {{ countByStatus(pill.value) }}
            </span>
          </button>
        </div>
      </div>

      <!-- Table -->
      <div v-if="filtered.length" class="surface-panel overflow-hidden">
        <div class="overflow-x-auto">
          <table class="min-w-full text-left text-sm">
            <thead class="bg-[rgba(19,54,74,0.05)] text-dental-secondary">
              <tr>
                <SortableTableHeader
                  label="Status"
                  :is-active="sortCol === 'status'"
                  :direction="sortDir"
                  @sort="setSort('status')"
                />
                <SortableTableHeader
                  label="Customer"
                  :is-active="sortCol === 'name'"
                  :direction="sortDir"
                  @sort="setSort('name')"
                />
                <SortableTableHeader
                  label="Subject"
                  hide-small
                  :is-active="sortCol === 'subject'"
                  :direction="sortDir"
                  @sort="setSort('subject')"
                />
                <SortableTableHeader
                  label="Date"
                  hide-medium
                  :is-active="sortCol === 'date'"
                  :direction="sortDir"
                  @sort="setSort('date')"
                />
                <th class="px-5 py-3.5 font-bold uppercase tracking-[0.16em]">Actions</th>
              </tr>
            </thead>
            <tbody>
              <template v-for="enquiry in filtered" :key="enquiry.id">
                <!-- Main row -->
                <tr
                  class="border-t border-[rgba(19,54,74,0.07)] bg-white/40 transition duration-150 hover:bg-white/70 cursor-pointer select-none"
                  @click="onRowClick($event, enquiry.id)"
                  @keydown="onRowKeydown($event, enquiry.id)"
                >
                  <!-- Status select — shrink to content -->
                  <td class="relative w-px whitespace-nowrap px-5 py-4" data-row-controls>
                    <label :for="`enquiry-status-${enquiry.id}`" class="sr-only">Enquiry status</label>
                    <select
                      :id="`enquiry-status-${enquiry.id}`"
                      :value="localStatus(enquiry)"
                      class="status-select"
                      :class="statusStyle(localStatus(enquiry)).select"
                      @change="(e) => setStatus(enquiry, e.target.value)"
                    >
                      <option
                        v-for="s in STATUS_OPTIONS.slice(1)"
                        :key="s.value"
                        :value="s.value"
                      >
                        {{ s.label }}
                      </option>
                    </select>
                  </td>

                  <!-- Customer -->
                  <td class="px-5 py-4">
                    <p class="font-semibold text-dental-blue-dark">{{ enquiry.name }}</p>
                    <p class="text-xs text-dental-secondary">{{ enquiry.email }}</p>
                    <p v-if="enquiry.clinic" class="text-xs text-dental-secondary">{{ enquiry.clinic }}</p>
                  </td>

                  <!-- Subject -->
                  <td class="hidden px-5 py-4 text-dental-secondary sm:table-cell">{{ enquiry.subject }}</td>

                  <!-- Date -->
                  <td class="hidden px-5 py-4 text-dental-secondary md:table-cell whitespace-nowrap">
                    {{ formatDate(enquiry.submittedAt) }}
                  </td>

                  <!-- Actions -->
                  <td class="px-5 py-4" data-row-controls>
                    <div class="flex flex-wrap gap-2">
                      <a
                        :href="`mailto:${enquiry.email}?subject=Re: ${encodeURIComponent(enquiry.subject)}`"
                        class="btn-secondary !px-3 !py-1.5 !text-xs"
                      >
                        Email
                      </a>
                      <a
                        v-if="enquiry.phone"
                        :href="waLink(enquiry)"
                        target="_blank"
                        rel="noopener"
                        class="btn-secondary !px-3 !py-1.5 !text-xs !border-[#1fa866] !text-[#1fa866] hover:!bg-[#1fa866] hover:!text-white"
                      >
                        WhatsApp
                      </a>
                      <!-- Expand indicator -->
                      <button
                        type="button"
                        :aria-expanded="expanded.has(enquiry.id)"
                        class="rounded-full border border-[rgba(19,54,74,0.12)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-dental-secondary transition duration-200 hover:border-dental-blue hover:text-dental-blue"
                        @click="toggleExpand(enquiry.id)"
                      >
                        {{ expanded.has(enquiry.id) ? 'Hide' : 'Message' }}
                      </button>
                    </div>
                  </td>
                </tr>

                <!-- Expanded message row -->
                <tr v-if="expanded.has(enquiry.id)" class="border-t border-[rgba(19,54,74,0.07)] bg-[rgba(19,54,74,0.02)]">
                  <td colspan="5" class="px-6 py-5">
                    <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div class="flex-1 min-w-0">
                        <p class="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-dental-blue">Message</p>
                        <p class="text-sm leading-7 text-dental-secondary whitespace-pre-line">{{ enquiry.message }}</p>
                      </div>
                      <div v-if="enquiry.phone" class="shrink-0 rounded-[1rem] border border-[rgba(19,54,74,0.1)] bg-white/60 p-4 text-sm">
                        <p class="text-xs font-bold uppercase tracking-[0.14em] text-dental-secondary">Phone</p>
                        <p class="mt-1 font-semibold text-dental-blue-dark">{{ enquiry.phone }}</p>
                      </div>
                    </div>

                    <p v-if="savingId === enquiry.id" class="mt-3 text-xs text-dental-secondary">Saving status...</p>
                    <p v-if="savedId === enquiry.id" class="mt-3 text-xs text-emerald-600">Status saved.</p>
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>

      <div v-else class="surface-panel py-12 text-center text-sm text-dental-secondary">
        {{ searchQuery || filterStatus !== 'all' || filterSubject
          ? 'No enquiries match the current filters.'
          : 'No enquiries received yet.' }}
      </div>
    </template>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { doc, updateDoc } from 'firebase/firestore'

const props = defineProps({
  enquiries: { type: Array, required: true },
  loading: { type: Boolean, default: false },
})

const { $db } = useNuxtApp()

// ── Statuses ──────────────────────────────────────────────────────────────────
const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New Lead' },
  { value: 'following_up', label: 'Following Up' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'closed_won', label: 'Closed Won' },
  { value: 'closed_lost', label: 'Closed Lost' },
]

const STATUS_STYLE = {
  new: { select: 'status-new' },
  following_up: { select: 'status-following-up' },
  qualified: { select: 'status-qualified' },
  closed_won: { select: 'status-closed-won' },
  closed_lost: { select: 'status-closed-lost' },
}

const statusStyle = (value) => STATUS_STYLE[value] ?? STATUS_STYLE.new

// ── Local state ───────────────────────────────────────────────────────────────
const statusOverrides = ref({})
const expanded = ref(new Set())
const savingId = ref(null)
const savedId = ref(null)

// ── Filter / sort state ───────────────────────────────────────────────────────
const searchQuery = ref('')
const filterStatus = ref('all')
const filterSubject = ref('')
const sortCol = ref('date')
const sortDir = ref('desc')

// ── Derived ───────────────────────────────────────────────────────────────────
const subjectOptions = computed(() => [...new Set(props.enquiries.map((e) => e.subject).filter(Boolean))])

const localStatus = (enquiry) => statusOverrides.value[enquiry.id] ?? enquiry.status ?? 'new'

const countByStatus = (status) => {
  if (status === 'all') return props.enquiries.length
  return props.enquiries.filter((e) => localStatus(e) === status).length
}

const filtered = computed(() => {
  let list = props.enquiries

  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(
      (e) =>
        [e.name, e.email, e.clinic, e.message]
          .some((v) => String(v ?? '').toLowerCase().includes(q)),
    )
  }

  if (filterStatus.value !== 'all') {
    list = list.filter((e) => localStatus(e) === filterStatus.value)
  }

  if (filterSubject.value) {
    list = list.filter((e) => e.subject === filterSubject.value)
  }

  const dir = sortDir.value === 'asc' ? 1 : -1
  return [...list].sort((a, b) => {
    switch (sortCol.value) {
      case 'name':
        return dir * (a.name ?? '').localeCompare(b.name ?? '')
      case 'subject':
        return dir * (a.subject ?? '').localeCompare(b.subject ?? '')
      case 'status': {
        const order = ['new', 'following_up', 'qualified', 'closed_won', 'closed_lost']
        return dir * (order.indexOf(localStatus(a)) - order.indexOf(localStatus(b)))
      }
      case 'date':
      default:
        return dir * (new Date(a.submittedAt) - new Date(b.submittedAt))
    }
  })
})

// ── Actions ───────────────────────────────────────────────────────────────────
const setSort = (col) => {
  if (sortCol.value === col) {
    sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortCol.value = col
    sortDir.value = col === 'date' ? 'desc' : 'asc'
  }
}

const toggleExpand = (id) => {
  const next = new Set(expanded.value)
  next.has(id) ? next.delete(id) : next.add(id)
  expanded.value = next
}

// Clicking anywhere on a row toggles its message, except in the cells holding controls.
const onRowClick = (event, id) => {
  if (event.target.closest('[data-row-controls]')) return
  toggleExpand(id)
}

// The Message button toggles by keyboard; Escape from within the row closes the message.
const onRowKeydown = (event, id) => {
  if (event.key !== 'Escape' || event.target.closest('select')) return
  if (expanded.value.has(id)) toggleExpand(id)
}

const setStatus = async (enquiry, newStatus) => {
  statusOverrides.value = { ...statusOverrides.value, [enquiry.id]: newStatus }
  savingId.value = enquiry.id
  savedId.value = null
  try {
    await updateDoc(doc($db, 'enquiries', enquiry.id), { status: newStatus })
    savedId.value = enquiry.id
    setTimeout(() => { if (savedId.value === enquiry.id) savedId.value = null }, 2000)
  } finally {
    savingId.value = null
  }
}

const formatDate = (iso) => {
  if (!iso) return ''
  return new Date(iso).toLocaleString('en-MY', { dateStyle: 'medium', timeStyle: 'short' })
}

const waLink = (enquiry) => {
  const number = enquiry.phone.replace(/\D/g, '')
  const text = encodeURIComponent(
    `Hi ${enquiry.name}, thank you for your enquiry regarding ${enquiry.subject}. This is Wise Heritage following up.`,
  )
  return `https://wa.me/${number}?text=${text}`
}
</script>

<style scoped>
.filter-select {
  appearance: none;
  -webkit-appearance: none;
  padding: 0.5rem 2rem 0.5rem 1rem;
  border-radius: 999px;
  border: 1.5px solid rgba(19, 54, 74, 0.14);
  background-color: rgba(255, 250, 243, 0.75);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2313364a' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #13364a;
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s, background-color 0.2s;
}
.filter-select:hover {
  border-color: rgba(19, 54, 74, 0.28);
  background-color: rgba(255, 250, 243, 0.95);
}
.filter-select:focus {
  border-color: rgba(46, 140, 139, 0.7);
  box-shadow: 0 0 0 3px rgba(159, 224, 209, 0.28);
  background-color: rgba(255, 250, 243, 0.95);
}

.status-select {
  appearance: none;
  -webkit-appearance: none;
  padding: 0.3rem 0rem 0.3rem 0.65rem;
  border-radius: 999px;
  border-width: 1.5px;
  border-style: solid;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.45rem center;
  outline: none;
  transition: box-shadow 0.2s;
}
.status-select:focus {
  box-shadow: 0 0 0 3px rgba(19, 54, 74, 0.1);
}

.status-new          { background: #eff6ff; color: #1d4ed8; border-color: #bfdbfe; }
.status-following-up { background: #fffbeb; color: #b45309; border-color: #fcd34d; }
.status-qualified    { background: #f5f3ff; color: #6d28d9; border-color: #ddd6fe; }
.status-closed-won   { background: #ecfdf5; color: #065f46; border-color: #a7f3d0; }
.status-closed-lost  { background: #f8fafc; color: #64748b; border-color: #cbd5e1; }
</style>
