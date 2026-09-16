<template>
  <Teleport to="body">
    <Transition name="toast">
      <div
        v-if="show"
        class="fixed bottom-24 right-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-2xl border px-5 py-4 text-sm font-semibold shadow-card-hover"
        :class="variantClasses"
        role="status"
        aria-live="polite"
      >
        <component :is="variantIcon" class="h-5 w-5 flex-shrink-0" />
        <span>{{ message }}</span>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
} from '@heroicons/vue/24/outline'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: 'success',
    validator: (value) => ['success', 'error', 'warn'].includes(value),
  },
  message: {
    type: String,
    default: '',
  },
})

const variants = {
  success: {
    icon: CheckCircleIcon,
    classes: 'border-dental-blue-dark bg-dental-blue-dark text-white',
  },
  error: {
    icon: ExclamationCircleIcon,
    classes: 'border-red-600 bg-red-600 text-white',
  },
  warn: {
    icon: ExclamationTriangleIcon,
    classes: 'border-amber-300 bg-amber-50 text-amber-950',
  },
}

const activeVariant = computed(() => variants[props.type] ?? variants.success)
const variantIcon = computed(() => activeVariant.value.icon)
const variantClasses = computed(() => activeVariant.value.classes)
</script>

<style scoped>
.toast-enter-active, .toast-leave-active { transition: all 0.3s cubic-bezier(0.22,1,0.36,1); }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(12px); }
</style>
