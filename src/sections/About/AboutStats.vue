<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { AboutStat } from './content'

const props = withDefaults(defineProps<{
  stats: [AboutStat, AboutStat, AboutStat]
  locale?: string
}>(), { locale: 'cs-CZ' })

const root = ref<HTMLElement | null>(null)
const counts = ref<number[]>([0, 0, 0])
let observer: IntersectionObserver | null = null
let started = false

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3
}

function runCountUp() {
  if (started) return
  started = true
  const startTime = performance.now()
  const DURATION = 1400

  function step(now: number) {
    const raw = Math.min((now - startTime) / DURATION, 1)
    const eased = easeOutCubic(raw)
    props.stats.forEach((stat, i) => {
      if (stat.value !== undefined) counts.value[i] = stat.value * eased
    })
    if (raw < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

function fmt(i: number, stat: AboutStat): string {
  const v = counts.value[i]
  if (stat.decimals) return v.toFixed(stat.decimals)
  return new Intl.NumberFormat(props.locale).format(Math.floor(v))
}

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => { if (entry.isIntersecting) { runCountUp(); observer!.disconnect() } },
    { threshold: 0.35 }
  )
  if (root.value) observer.observe(root.value)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div ref="root" class="grid grid-cols-3 gap-[18px]">
    <div
      v-for="(stat, i) in stats"
      :key="i"
      class="flex flex-col gap-1.5 rounded-[14px] border border-gold/20 bg-gold/[0.04] p-[22px]"
    >
      <template v-if="stat.icon">
        <span class="font-display text-2xl text-gold leading-none">{{ stat.icon }}</span>
        <span class="font-sans text-sm leading-snug text-cream-muted">{{ stat.label }}</span>
      </template>
      <template v-else>
        <span class="font-display text-[1.7rem] font-medium leading-none text-gold">
          {{ fmt(i, stat) }}{{ stat.suffix }}
        </span>
        <span class="font-sans text-sm leading-snug text-cream-muted">{{ stat.label }}</span>
      </template>
    </div>
  </div>
</template>
