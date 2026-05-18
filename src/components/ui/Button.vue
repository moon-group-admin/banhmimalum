<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'gold' | 'red' | 'ghost'
  size?: 'sm' | 'md'
  as?: 'button' | 'a'
  href?: string
  target?: string
  rel?: string
}>(), {
  variant: 'gold',
  size: 'md',
  as: 'button',
})
</script>

<template>
  <component
    :is="as"
    :href="href"
    :target="target"
    :rel="rel"
    class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-sans font-medium uppercase tracking-widest transition-all duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    :class="[
      size === 'md' ? 'min-h-[46px] px-6 text-[0.78rem]' : 'min-h-[38px] px-4 text-[0.72rem]',
      variant === 'gold' && 'border border-gold/40 bg-gold/10 text-gold hover:border-gold/70 hover:bg-gold/20 hover:shadow-[0_8px_22px_-10px_rgba(212,168,67,0.5)]',
      variant === 'red'  && 'bg-red text-cream hover:bg-red-deep hover:shadow-[0_8px_22px_-10px_rgba(200,75,47,0.6)]',
      variant === 'ghost'&& 'border border-line text-cream-muted hover:border-line-soft hover:text-cream',
    ]"
  >
    <slot />
  </component>
</template>
