<template>
  <Teleport to="body">
    <Transition name="dialog-fade">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/30 backdrop-blur-sm"
        @click.self="onCancel"
        @keydown="onDialogKeydown"
      >
        <Transition name="dialog-scale">
          <div
            v-if="isOpen"
            ref="panel"
            tabindex="-1"
            class="surface-panel w-full max-w-sm rounded-2xl p-8 shadow-xl focus:outline-none"
            role="alertdialog"
            aria-modal="true"
            :aria-labelledby="`dialog-title-${id}`"
            :aria-describedby="`dialog-desc-${id}`"
          >
            <!-- Icon -->
            <div
              v-if="icon"
              class="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full"
              :class="iconClasses"
            >
              <component :is="icon" class="h-6 w-6" />
            </div>

            <!-- Title -->
            <h2
              :id="`dialog-title-${id}`"
              class="font-heading text-xl font-bold text-dental-blue-dark"
            >
              {{ title }}
            </h2>

            <!-- Description -->
            <p
              v-if="description"
              :id="`dialog-desc-${id}`"
              class="mt-2 text-sm leading-6 text-dental-secondary"
            >
              {{ description }}
            </p>

            <!-- Actions -->
            <div class="mt-8 flex gap-3">
              <button
                type="button"
                class="flex-1 rounded-full border border-[rgba(19,54,74,0.12)] px-4 py-2.5 text-sm font-bold uppercase tracking-[0.16em] text-dental-secondary transition duration-300 hover:border-dental-blue hover:text-dental-blue"
                @click="onCancel"
              >
                {{ cancelLabel }}
              </button>
              <button
                type="button"
                class="flex-1 flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold uppercase tracking-[0.16em] text-white transition duration-300"
                :class="actionButtonClasses"
                :disabled="isLoading"
                @click="onConfirm"
              >
                <span v-if="isLoading" class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                {{ isLoading ? loadingLabel : actionLabel }}
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  actionLabel: {
    type: String,
    default: 'Confirm',
  },
  cancelLabel: {
    type: String,
    default: 'Cancel',
  },
  variant: {
    type: String,
    enum: ['danger', 'success', 'info'],
    default: 'info',
  },
  icon: {
    type: Object,
    default: null,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  loadingLabel: {
    type: String,
    default: 'Loading...',
  },
})

const emit = defineEmits(['confirm', 'cancel'])

const id = Math.random().toString(36).slice(2, 11)

const actionButtonClasses = computed(() => {
  const base = 'disabled:opacity-50 disabled:cursor-not-allowed'
  switch (props.variant) {
    case 'danger':
      return `${base} bg-red-600 hover:bg-red-700`
    case 'success':
      return `${base} bg-emerald-600 hover:bg-emerald-700`
    default:
      return `${base} bg-dental-blue hover:bg-dental-blue-dark`
  }
})

const iconClasses = computed(() => {
  switch (props.variant) {
    case 'danger':
      return 'bg-red-50 text-red-600'
    case 'success':
      return 'bg-emerald-50 text-emerald-600'
    default:
      return 'bg-dental-blue/10 text-dental-blue'
  }
})

const onConfirm = () => {
  emit('confirm')
}

const onCancel = () => {
  emit('cancel')
}

const onDialogKeydown = (event) => {
  if (event.key !== 'Escape') return
  event.stopPropagation()
  onCancel()
}

// Move focus into the dialog so Escape reaches it, and hand focus back on close.
const panel = ref(null)
let previouslyFocused = null

watch(() => props.isOpen, async (open) => {
  if (!import.meta.client) return
  if (open) {
    previouslyFocused = document.activeElement
    await nextTick()
    panel.value?.focus()
  } else {
    previouslyFocused?.focus?.()
    previouslyFocused = null
  }
}, { immediate: true })
</script>

<style scoped>
.dialog-fade-enter-active,
.dialog-fade-leave-active {
  transition: opacity 0.2s ease;
}

.dialog-fade-enter-from,
.dialog-fade-leave-to {
  opacity: 0;
}

.dialog-scale-enter-active,
.dialog-scale-leave-active {
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.dialog-scale-enter-from,
.dialog-scale-leave-to {
  transform: scale(0.95);
  opacity: 0;
}
</style>
