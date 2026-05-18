<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useLang } from '@/composables/useLang'
import { INGREDIENTS, assemblyContent } from './content'

const { lang } = useLang()
const c = computed(() => assemblyContent[lang.value])

const sectionRef = ref<HTMLElement | null>(null)
const canvasRef  = ref<HTMLElement | null>(null)
const sparkleRef = ref<HTMLElement | null>(null)

const stage         = ref(0)
const showFinalCard = ref(false)

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
}

let ticking = false

function update() {
  if (!sectionRef.value || !canvasRef.value || !sparkleRef.value) return
  const rect  = sectionRef.value.getBoundingClientRect()
  const vh    = window.innerHeight
  const total = rect.height - vh
  const raw   = Math.max(0, Math.min(1, -rect.top / total))

  // Progress p (eased, 0 → 1)
  let p = 0
  if (raw >= 0.15 && raw < 0.75) p = (raw - 0.15) / 0.60
  else if (raw >= 0.75)          p = 1
  p = easeInOut(p)

  canvasRef.value.style.setProperty('--p', String(p))

  // Gold glow during sparkle window (peaks at raw ≈ 0.80)
  const glow = (raw >= 0.68 && raw <= 0.92)
    ? Math.sin((raw - 0.68) / 0.24 * Math.PI)
    : 0
  canvasRef.value.style.setProperty('--glow', String(glow))

  // Sparkle streak (220 × 60 px gaussian blur, sweeps left → right)
  const sp = sparkleRef.value
  if (raw >= 0.68 && raw <= 0.92) {
    const t = (raw - 0.68) / 0.24
    sp.style.transform = `translateX(${-120 + t * 240}px)`
    sp.style.opacity   = String(Math.sin(t * Math.PI) * 0.65)
  } else {
    sp.style.opacity = '0'
  }

  // Stage text
  if      (raw < 0.18) stage.value = 0
  else if (raw < 0.45) stage.value = 1
  else if (raw < 0.72) stage.value = 2
  else                 stage.value = 3

  showFinalCard.value = raw >= 0.85
  ticking = false
}

function onScroll() {
  if (!ticking) { ticking = true; requestAnimationFrame(update) }
}

function ingredientStyle(ing: typeof INGREDIENTS[number]) {
  return {
    '--x':             ing.x,
    '--y':             ing.y,
    '--r':             ing.r,
    '--cx':            ing.cx,
    '--cy':            ing.cy,
    '--rEnd':          ing.rEnd,
    '--scale':         1,
    '--emoji-size':    ing.emojiSize,
    '--emoji-size-mob': ing.emojiSizeMob,
  }
}

onMounted(() => {
  if (REDUCED) {
    // Under reduced motion: jump straight to assembled state
    canvasRef.value?.style.setProperty('--p', '1')
    canvasRef.value?.style.setProperty('--glow', '0')
    showFinalCard.value = true
    stage.value = 3
  } else {
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
  }
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <section
    ref="sectionRef"
    id="assembly"
    class="assembly-section relative bg-bg-2"
    aria-label="Sestavení bánh mì"
  >
    <!-- 400 vh scroll track -->
    <div style="height: 400vh;">
      <div
        class="assembly-sticky"
        style="position: sticky; top: 0; height: 100vh; overflow: hidden;"
      >
        <div class="grid h-full grid-cols-1 min-[980px]:grid-cols-2">

          <!-- ── Left: ingredient canvas ── -->
          <div
            ref="canvasRef"
            class="assembly-canvas relative flex items-center justify-center overflow-hidden bg-bg-2"
            style="--p: 0; --glow: 0; height: 100vh;"
          >
            <!-- Eyebrow label -->
            <p class="pointer-events-none absolute top-8 left-1/2 -translate-x-1/2 z-10 font-serif text-[11px] uppercase tracking-[0.45em] text-gold/50">
              {{ c.eyebrow }}
            </p>

            <!-- Ingredient stage (zero-size anchor at visual center) -->
            <div class="ingredient-stage" style="position: absolute; top: 50%; left: 50%; width: 0; height: 0;">
              <div
                v-for="ing in INGREDIENTS"
                :key="ing.id"
                class="ingredient"
                :style="ingredientStyle(ing)"
              >
                <!-- Emoji -->
                <span class="ingredient-emoji" aria-hidden="true">{{ ing.emoji }}</span>

                <!-- Annotation label -->
                <div
                  class="ingredient-label"
                  :class="ing.labelSide === 'right' ? 'label-right' : 'label-left'"
                >
                  <div class="label-tick" :class="ing.labelSide === 'right' ? 'tick-right' : 'tick-left'" />
                  <div class="label-vi">{{ ing.nameVi }}</div>
                  <div class="label-local">{{ c.ingredientNames[ing.id] }}</div>
                </div>
              </div>
            </div>

            <!-- Sparkle streak -->
            <div
              ref="sparkleRef"
              class="sparkle"
              aria-hidden="true"
              style="opacity: 0;"
            />
          </div>

          <!-- ── Right: text column ── -->
          <div class="flex flex-col justify-center px-8 py-12 min-[980px]:px-12 max-[979px]:hidden">

            <!-- Stage progress dots -->
            <div class="mb-8 flex items-center gap-2">
              <div
                v-for="i in 4"
                :key="i"
                class="h-1.5 rounded-full transition-all duration-500"
                :style="{
                  width:      stage === i - 1 ? '48px' : '28px',
                  background: stage === i - 1 ? 'var(--color-gold)' : 'rgba(245,240,232,0.12)',
                }"
              />
            </div>

            <!-- Stage heading -->
            <Transition name="stage" mode="out-in">
              <h2
                :key="stage"
                class="mb-4 font-display text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-tight text-cream"
              >
                {{ c.stageTitle[stage] }}
              </h2>
            </Transition>

            <!-- Stage body -->
            <Transition name="stage" mode="out-in">
              <p :key="stage" class="max-w-[38ch] font-serif italic text-[1.05rem] leading-relaxed text-cream-muted">
                {{ c.stageBodies[stage] }}
              </p>
            </Transition>

            <!-- Final card (goldPulse) -->
            <Transition name="stage">
              <div
                v-if="showFinalCard"
                class="final-card mt-8 rounded-[14px] border border-gold/30 p-6"
                style="background: rgba(212,168,67,0.06);"
              >
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <p class="font-display text-[22px] font-medium text-cream">{{ c.finalName }}</p>
                    <p class="mt-0.5 font-serif italic text-[14px] text-cream-dim">{{ c.finalSub }}</p>
                  </div>
                  <p class="shrink-0 font-display text-[24px] font-medium leading-none text-gold">
                    {{ c.finalPrice }}
                  </p>
                </div>
              </div>
            </Transition>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ── Ingredient transform driven entirely by --p (inherited from canvas) ── */
.ingredient {
  position: absolute;
  top: 0;
  left: 0;
  transform:
    translate(-50%, -50%)
    translate(
      calc(var(--x) * 1px * (1 - var(--p)) + var(--cx) * 1px * var(--p)),
      calc(var(--y) * 1px * (1 - var(--p)) + var(--cy) * 1px * var(--p))
    )
    rotate(calc(var(--r) * 1deg * (1 - var(--p)) + var(--rEnd) * 1deg * var(--p)))
    scale(calc(var(--scale) * (1 - 0.15 * var(--p))));
  filter:
    drop-shadow(0 12px 22px rgba(0,0,0,0.55))
    drop-shadow(0 0 calc(var(--glow) * 24px) rgba(212,168,67,0.6));
  will-change: transform, filter;
}

.ingredient-emoji {
  display: block;
  font-size: calc(var(--emoji-size) * 1px);
  line-height: 1;
  user-select: none;
}

/* ── Ingredient label ── */
.ingredient-label {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  white-space: nowrap;
  /* Labels fade out as p → 0.5, gone by p = 0.5 */
  opacity: calc(max(0, 1 - var(--p) * 2));
  pointer-events: none;
}
.label-right { left: calc(100% + 16px); text-align: left; }
.label-left  { right: calc(100% + 16px); text-align: right; }

.label-vi    { font-family: var(--font-display); font-size: 16px; color: var(--color-gold); line-height: 1.2; }
.label-local { font-family: var(--font-serif); font-style: italic; font-size: 14px; color: var(--color-cream-muted); line-height: 1.2; }

/* Tick line */
.label-tick {
  position: absolute;
  top: 50%;
  width: 12px;
  height: 1px;
  background: rgba(212,168,67,0.6);
}
.tick-right { right: 100%; margin-right: 4px; }
.tick-left  { left: 100%;  margin-left: 4px; }

/* ── Sparkle streak ── */
.sparkle {
  position: absolute;
  width: 220px;
  height: 60px;
  filter: blur(20px);
  background: linear-gradient(90deg, transparent, rgba(255,250,220,0.85), transparent);
  pointer-events: none;
}

/* ── Stage text transitions ── */
.stage-enter-active { transition: opacity 0.4s ease, transform 0.4s ease; }
.stage-leave-active { transition: opacity 0.3s ease, transform 0.3s ease; }
.stage-enter-from   { opacity: 0; transform: translateY(8px); }
.stage-leave-to     { opacity: 0; transform: translateY(-8px); }

/* ── Final card ── */
.final-card { animation: goldPulse 3.5s ease-in-out infinite; }
@keyframes goldPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(212,168,67,0); }
  50%       { box-shadow: 0 0 24px 6px rgba(212,168,67,0.14); }
}

/* ── Mobile ── */
@media (max-width: 979px) {
  .assembly-canvas { height: 52vh !important; }
  .ingredient-emoji { font-size: calc(var(--emoji-size-mob) * 1px) !important; }
}

/* ── Reduced motion: snap to assembled ── */
@media (prefers-reduced-motion: reduce) {
  .ingredient {
    transform:
      translate(-50%, -50%)
      translate(calc(var(--cx) * 1px), calc(var(--cy) * 1px))
      rotate(calc(var(--rEnd) * 1deg));
    filter: drop-shadow(0 12px 22px rgba(0,0,0,0.55));
    transition: none;
  }
  .ingredient-label { opacity: 0; }
  .final-card { animation: none; }
}
</style>
