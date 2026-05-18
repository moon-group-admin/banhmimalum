<script setup lang="ts">
withDefaults(defineProps<{
  align?: 'left' | 'center'
}>(), { align: 'center' })
</script>

<template>
  <div
    class="bamboo-divider flex items-center gap-3"
    :class="align === 'center' ? 'justify-center' : 'justify-start'"
  >
    <span class="bamboo-line" />
    <slot />
    <span class="bamboo-line" />
  </div>
</template>

<style scoped>
.bamboo-line {
  display: block;
  height: 1px;
  width: 48px;
  background: linear-gradient(90deg, transparent, var(--color-gold), transparent);
  transform: scaleX(0);
  transition: transform 1.3s cubic-bezier(0.22, 0.61, 0.36, 1) 0.2s;
}

/* Triggered when IntersectionObserver adds .in-view to .bamboo-divider */
.bamboo-divider.in-view .bamboo-line {
  transform: scaleX(1);
}

@media (prefers-reduced-motion: reduce) {
  .bamboo-line { transform: scaleX(1); transition: none; }
}
</style>
