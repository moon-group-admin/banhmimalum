<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { X } from 'lucide-vue-next'

const props = defineProps<{ open: boolean }>()
const emit  = defineEmits<{ 'update:open': [value: boolean] }>()

const dialogRef    = ref<HTMLElement | null>(null)
let   triggerEl: Element | null = null

const FOCUSABLE = [
  'a[href]', 'button:not([disabled])', 'input:not([disabled])',
  'select:not([disabled])', 'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

function getFocusable() {
  return Array.from(dialogRef.value?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])
}

function trapFocus(e: KeyboardEvent) {
  if (e.key !== 'Tab') return
  const els = getFocusable()
  if (!els.length) return
  const first = els[0]
  const last  = els[els.length - 1]
  if (e.shiftKey) {
    if (document.activeElement === first) { e.preventDefault(); last.focus() }
  } else {
    if (document.activeElement === last)  { e.preventDefault(); first.focus() }
  }
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}

function close() {
  emit('update:open', false)
}

watch(() => props.open, async (val) => {
  if (val) {
    triggerEl = document.activeElement
    await nextTick()
    getFocusable()[0]?.focus()
    window.addEventListener('keydown', onKey)
    window.addEventListener('keydown', trapFocus)
  } else {
    window.removeEventListener('keydown', onKey)
    window.removeEventListener('keydown', trapFocus)
    ;(triggerEl as HTMLElement | null)?.focus()
    triggerEl = null
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('keydown', trapFocus)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="bml-modal">
      <div
        v-if="open"
        class="bml-modal-backdrop fixed inset-0 z-[200] flex items-center justify-center p-4"
        style="background: rgba(8,6,3,0.82); backdrop-filter: blur(10px);"
        @click.self="close"
      >
        <div
          ref="dialogRef"
          class="bml-modal-card relative w-full max-w-[420px] rounded-[18px] border border-line-soft bg-surface p-8"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="open ? 'modal-title' : undefined"
        >
          <!-- Close button -->
          <button
            class="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-line-soft text-cream-dim transition-all duration-200 hover:-translate-y-px hover:text-cream"
            :aria-label="'Zavřít'"
            @click="close"
          >
            <X :size="14" />
          </button>

          <!-- Title slot -->
          <h2
            id="modal-title"
            class="mb-3 font-display text-[22px] font-medium text-cream"
          >
            <slot name="title" />
          </h2>

          <!-- Body -->
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
/* Reuses the same bml-modal transition already defined in DishModal.vue's global style block */
/* Only define if not already present — these class names are namespaced so no collision */
.bml-modal-enter-active { transition: opacity 0.25s ease; }
.bml-modal-leave-active  { transition: opacity 0.2s ease; }
.bml-modal-enter-from,
.bml-modal-leave-to      { opacity: 0; }

.bml-modal-enter-active .bml-modal-card {
  transition: transform 0.3s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.25s ease;
}
.bml-modal-leave-active .bml-modal-card {
  transition: transform 0.2s ease-in, opacity 0.2s ease;
}
.bml-modal-enter-from .bml-modal-card,
.bml-modal-leave-to   .bml-modal-card { transform: scale(0.94); opacity: 0; }

@media (prefers-reduced-motion: reduce) {
  .bml-modal-enter-active,
  .bml-modal-leave-active,
  .bml-modal-enter-active .bml-modal-card,
  .bml-modal-leave-active .bml-modal-card { transition: none; }
}
</style>
