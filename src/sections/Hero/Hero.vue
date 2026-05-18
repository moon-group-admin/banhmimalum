<script setup lang="ts">
import { computed } from 'vue'
import Container from '@/components/ui/Container.vue'
import Button from '@/components/ui/Button.vue'
import HeroFrame from './HeroFrame.vue'
import HeroParticles from './HeroParticles.vue'
import HeroScrollIndicator from './HeroScrollIndicator.vue'
import { heroContent } from './content'
import { useLang } from '@/composables/useLang'

const { lang } = useLang()
const c = computed(() => heroContent[lang.value])
</script>

<template>
  <header
    id="hero"
    class="hero relative flex min-h-svh items-center justify-center overflow-hidden"
    aria-labelledby="hero-heading"
  >
    <!-- Radial gradient background -->
    <div class="pointer-events-none absolute inset-0 hero-bg" aria-hidden="true" />

    <!-- Sesame seed particles -->
    <HeroParticles />

    <!-- Ornament frame -->
    <HeroFrame />

    <!-- Main content -->
    <Container class="relative z-10">
      <div class="mx-auto max-w-[880px] px-[clamp(24px,5vw,60px)] py-[clamp(48px,8vh,80px)] text-center">

        <!-- Eyebrow -->
        <p
          class="reveal mb-6 font-serif text-[11px] uppercase tracking-[0.45em] text-gold"
          style="--delay: 450ms"
        >
          {{ c.eyebrow }}
        </p>

        <!-- H1 -->
        <h1 id="hero-heading" class="mb-6 leading-[0.92] text-balance">
          <span
            class="reveal block font-display text-[clamp(48px,8vw,104px)] font-medium tracking-[-0.01em] text-cream"
            style="--delay: 600ms"
          >
            {{ c.titleDisplay }}
          </span>
          <span
            class="reveal block font-script text-[clamp(42px,7.4vw,96px)] text-gold"
            style="--delay: 850ms"
          >
            {{ c.titleScript }}
          </span>
        </h1>

        <!-- Tagline -->
        <p
          class="reveal mx-auto mb-8 max-w-[42ch] font-serif italic text-[clamp(1rem,1.4vw,1.2rem)] leading-relaxed text-cream-muted"
          style="--delay: 1050ms"
        >
          {{ c.tagline }}
        </p>

        <!-- Meta items -->
        <div
          class="reveal mb-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-sans text-[0.72rem] uppercase tracking-widest text-cream-dim"
          style="--delay: 1050ms"
        >
          <template v-for="(item, i) in c.meta" :key="item">
            <span>{{ item }}</span>
            <span v-if="i < 2" class="text-gold" aria-hidden="true">✦</span>
          </template>
        </div>

        <!-- CTA -->
        <div class="reveal" style="--delay: 1250ms">
          <Button variant="gold" size="md" as="a" href="#menu">
            {{ c.cta }}
          </Button>
        </div>

      </div>
    </Container>

    <HeroScrollIndicator />
  </header>
</template>

<style scoped>
.hero-bg {
  background:
    radial-gradient(1100px 700px at 50% 30%, rgba(212,168,67,0.10) 0%, transparent 65%),
    radial-gradient(800px  500px at 80% 80%, rgba(200,75,47,0.07)  0%, transparent 60%),
    var(--color-bg);
}

.reveal {
  opacity: 0;
  transform: translateY(22px);
  animation: heroFadeUp 1.1s cubic-bezier(0.22, 0.61, 0.36, 1) both;
  animation-delay: var(--delay, 0ms);
}

@keyframes heroFadeUp {
  to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .reveal { animation: none; opacity: 1; transform: none; }
}
</style>
