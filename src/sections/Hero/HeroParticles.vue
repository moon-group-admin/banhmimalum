<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const canvas = ref<HTMLCanvasElement | null>(null)
let raf = 0

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const COUNT = 60

interface Particle {
  x: number; y: number; r: number
  vx: number; vy: number
  gold: boolean; opacity: number
}

onMounted(() => {
  if (REDUCED || !canvas.value) return

  const el = canvas.value
  const ctx = el.getContext('2d')!
  const dpr = Math.min(devicePixelRatio, 2)
  let W = 0, H = 0
  const particles: Particle[] = []

  function resize() {
    W = el.offsetWidth; H = el.offsetHeight
    el.width = W * dpr; el.height = H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  function seed() {
    particles.length = 0
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 2.2 + 0.6,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(Math.random() * 0.25 + 0.05),
        gold: Math.random() < 0.7,
        opacity: Math.random() * 0.45 + 0.15,
      })
    }
  }

  function tick() {
    ctx.clearRect(0, 0, W, H)
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy
      if (p.y < -8)    { p.y = H + 8; p.x = Math.random() * W }
      if (p.x < -8)    { p.x = W + 8 }
      if (p.x > W + 8) { p.x = -8 }
      ctx.beginPath()
      ctx.ellipse(p.x, p.y, p.r, p.r * 0.5, Math.PI / 4, 0, Math.PI * 2)
      ctx.fillStyle = p.gold
        ? `rgba(212,168,67,${p.opacity})`
        : `rgba(245,240,232,${p.opacity * 0.55})`
      ctx.fill()
    }
    raf = requestAnimationFrame(tick)
  }

  resize(); seed(); tick()

  const ro = new ResizeObserver(() => { resize(); seed() })
  ro.observe(el)
  onUnmounted(() => { ro.disconnect(); cancelAnimationFrame(raf) })
})
</script>

<template>
  <canvas
    ref="canvas"
    class="pointer-events-none absolute inset-0 h-full w-full"
    aria-hidden="true"
  />
</template>
