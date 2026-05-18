<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import Button from '@/components/ui/Button.vue'
import { allergenNames, type MenuItem, type Lang, type AllergenCode } from './content'

const props = defineProps<{
  item: MenuItem | null
  lang: Lang
  open: boolean
  strings: {
    ingredientsLabel: string
    allergensLabel: string
    orderCta: string
  }
}>()

const emit = defineEmits<{ close: [] }>()

// ── Carousel ────────────────────────────────────────────────────────────────

const slideIndex = ref(0)

const SLIDES = [
  'radial-gradient(ellipse at 40% 45%, #7a4a1a 0%, #2a100a 75%)',
  'radial-gradient(ellipse at 62% 38%, #b8720d 0%, #2a1205 75%)',
  'radial-gradient(ellipse at 50% 58%, #7a1a0a 0%, #160505 75%)',
]

function next() { slideIndex.value = (slideIndex.value + 1) % SLIDES.length }
function prev() { slideIndex.value = (slideIndex.value - 1 + SLIDES.length) % SLIDES.length }

let touchX = 0
function onTouchStart(e: TouchEvent) { touchX = e.touches[0].clientX }
function onTouchEnd(e: TouchEvent) {
  const d = e.changedTouches[0].clientX - touchX
  if (d > 40) prev()
  else if (d < -40) next()
}

// ── Body scroll lock ─────────────────────────────────────────────────────────

watch(() => props.open, (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
  if (val) slideIndex.value = 0
})

// ── Keyboard ─────────────────────────────────────────────────────────────────

function onKey(e: KeyboardEvent) {
  if (!props.open) return
  if (e.key === 'Escape')     emit('close')
  if (e.key === 'ArrowRight') next()
  if (e.key === 'ArrowLeft')  prev()
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})

// ── Allergen badge classes ───────────────────────────────────────────────────

const allergenClass: Record<AllergenCode, string> = {
  G: 'border-allergen-g/40 bg-allergen-g/15 text-allergen-g',
  L: 'border-allergen-l/40 bg-allergen-l/15 text-allergen-l',
  E: 'border-allergen-e/40 bg-allergen-e/15 text-allergen-e',
  N: 'border-allergen-n/40 bg-allergen-n/15 text-allergen-n',
}
</script>

<template>
  <Teleport to="body">
    <Transition name="bml-modal">
      <div
        v-if="open && item"
        class="bml-modal-backdrop fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4"
        style="background: rgba(8,6,3,0.78); backdrop-filter: blur(10px);"
        @click.self="emit('close')"
      >
        <div
          class="bml-modal-card relative w-full overflow-y-auto rounded-t-[22px] bg-surface sm:max-w-[520px] sm:rounded-[22px]"
          style="max-height: 92vh;"
          role="dialog"
          aria-modal="true"
          :aria-label="item.name[lang]"
        >
          <!-- Close -->
          <button
            class="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line-soft text-cream-dim transition-all duration-200 hover:-translate-y-0.5 hover:text-cream"
            aria-label="Zavřít"
            @click="emit('close')"
          >
            ✕
          </button>

          <!-- Icon header -->
          <div
            class="flex h-[140px] items-center justify-center"
            style="background: radial-gradient(ellipse at 50% 80%, rgba(212,168,67,0.22), transparent 70%);"
            aria-hidden="true"
          >
            <span class="bml-bob-in block text-[88px] leading-none">{{ item.emoji }}</span>
          </div>

          <!-- Scrollable body -->
          <div class="px-6 pb-8">
            <!-- Name -->
            <div class="mb-4 text-center">
              <h2 class="font-display text-[32px] font-medium leading-tight text-cream">
                {{ item.name[lang] }}
              </h2>
              <p v-if="lang !== 'vi'" class="mt-1 font-serif italic text-[14px] text-cream-dim">
                {{ item.nameVi }}
              </p>
            </div>

            <!-- Photo carousel -->
            <div
              class="relative overflow-hidden rounded-[14px]"
              style="aspect-ratio: 16/10;"
              @touchstart.passive="onTouchStart"
              @touchend.passive="onTouchEnd"
            >
              <div
                v-for="(slide, i) in SLIDES"
                :key="i"
                class="absolute inset-0 transition-opacity duration-500"
                :style="{ background: slide, opacity: i === slideIndex ? 1 : 0 }"
                aria-hidden="true"
              />
              <!-- Arrow: prev -->
              <button
                class="absolute left-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-sm transition-all duration-200 hover:bg-black/60 hover:scale-105"
                aria-label="Předchozí snímek"
                @click.stop="prev"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <!-- Arrow: next -->
              <button
                class="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-sm transition-all duration-200 hover:bg-black/60 hover:scale-105"
                aria-label="Další snímek"
                @click.stop="next"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              <!-- Dot nav -->
              <div class="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
                <button
                  v-for="(_, i) in SLIDES"
                  :key="i"
                  class="h-1.5 rounded-full transition-all duration-300"
                  :class="i === slideIndex ? 'w-[18px] bg-gold' : 'w-1.5 bg-cream/30'"
                  :aria-label="`Slide ${i + 1}`"
                  :aria-current="i === slideIndex ? 'true' : undefined"
                  @click="slideIndex = i"
                />
              </div>
            </div>

            <!-- Price -->
            <p class="mt-5 text-center font-display text-[38px] font-medium leading-none text-gold">
              {{ item.price }} Kč
            </p>

            <!-- Description -->
            <p class="mt-3 text-center font-serif italic text-[16px] leading-relaxed text-cream-muted">
              {{ item.description[lang] }}
            </p>

            <!-- Ingredients -->
            <div v-if="item.ingredients[lang]?.length" class="mt-6">
              <p class="mb-2.5 font-serif text-[11px] uppercase tracking-[0.4em] text-gold">
                {{ strings.ingredientsLabel }}
              </p>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="ing in item.ingredients[lang]"
                  :key="ing"
                  class="rounded-full border border-line-soft bg-cream/[0.05] px-3 py-1 font-sans text-[12px] text-cream-muted"
                >
                  {{ ing }}
                </span>
              </div>
            </div>

            <!-- Allergens -->
            <div v-if="item.allergens.length" class="mt-5">
              <p class="mb-2.5 font-serif text-[11px] uppercase tracking-[0.4em] text-gold">
                {{ strings.allergensLabel }}
              </p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="code in item.allergens"
                  :key="code"
                  class="rounded-full border px-3 py-1 font-sans text-[12px]"
                  :class="allergenClass[code]"
                >
                  {{ code }} · {{ allergenNames[lang][code] }}
                </span>
              </div>
            </div>

            <!-- Wolt CTA -->
            <Button
              variant="red"
              size="md"
              as="a"
              href="https://wolt.com"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-7 w-full"
            >
              {{ strings.orderCta }}
            </Button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<!-- Non-scoped: Vue Transition must target .bml-modal-card during enter/leave -->
<style>
.bml-modal-enter-active { transition: opacity 0.25s ease; }
.bml-modal-leave-active  { transition: opacity 0.2s ease; }
.bml-modal-enter-from,
.bml-modal-leave-to      { opacity: 0; }

.bml-modal-enter-active .bml-modal-card {
  transition: transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.25s ease;
}
.bml-modal-leave-active .bml-modal-card {
  transition: transform 0.25s ease-in, opacity 0.2s ease;
}
.bml-modal-enter-from .bml-modal-card,
.bml-modal-leave-to   .bml-modal-card { transform: scale(0.92); opacity: 0; }

.bml-bob-in {
  animation: bmlBobIn 0.6s cubic-bezier(0.22, 0.61, 0.36, 1) both;
}
@keyframes bmlBobIn {
  0%   { transform: translateY(20px) scale(0.6); opacity: 0; }
  70%  { transform: translateY(-6px) scale(1.05); opacity: 1; }
  100% { transform: translateY(0)    scale(1);    opacity: 1; }
}

@media (max-width: 600px) {
  .bml-modal-card {
    border-radius: 0 !important;
    max-height: 100dvh !important;
    height: 100dvh;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bml-bob-in { animation: none; }
  .bml-modal-enter-active,
  .bml-modal-leave-active,
  .bml-modal-enter-active .bml-modal-card,
  .bml-modal-leave-active .bml-modal-card { transition: none; }
}
</style>
