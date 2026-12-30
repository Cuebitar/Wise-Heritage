<template>
  <th class="px-5 py-3.5 font-bold uppercase tracking-[0.16em]" :class="{ 'hidden sm:table-cell': hideSmall, 'hidden md:table-cell': hideMedium, 'hidden lg:table-cell': hideLarge }">
    <button
      type="button"
      class="flex items-center gap-2 cursor-pointer hover:text-dental-blue-dark transition duration-200 group"
      @click="$emit('sort')"
    >
      <span>{{ label }}</span>

      <!-- Active column: single arrow showing sort direction -->
      <svg
        v-if="isActive"
        class="h-4 w-4 flex-shrink-0 text-dental-blue"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          :d="direction === 'asc' ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'"
        />
      </svg>

      <!-- Inactive column: double chevron, only visible on hover -->
      <svg
        v-else
        class="h-4 w-4 flex-shrink-0 text-dental-secondary opacity-0 transition duration-200 group-hover:opacity-60"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M8 9l4-4 4 4" />
        <path stroke-linecap="round" stroke-linejoin="round" d="M8 15l4 4 4-4" />
      </svg>
    </button>
  </th>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: false,
  },
  direction: {
    type: String,
    enum: ['asc', 'desc'],
    default: 'asc',
  },
  hideSmall: {
    type: Boolean,
    default: false,
  },
  hideMedium: {
    type: Boolean,
    default: false,
  },
  hideLarge: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['sort'])
</script>
