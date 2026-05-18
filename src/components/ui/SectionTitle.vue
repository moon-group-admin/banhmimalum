<script setup lang="ts">
import EyebrowLabel from './EyebrowLabel.vue'
import BambooDivider from './BambooDivider.vue'

withDefaults(defineProps<{
  eyebrow?: string
  heading?: string
  sub?: string
  align?: 'left' | 'center'
  level?: 2 | 3
}>(), {
  align: 'center',
  level: 2,
})
</script>

<template>
  <div :class="align === 'center' ? 'text-center' : 'text-left'">
    <BambooDivider v-if="eyebrow" :align="align" class="mb-3">
      <EyebrowLabel :text="eyebrow" :align="align" />
    </BambooDivider>

    <component
      :is="`h${level}`"
      class="mt-0 font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.01em] text-balance text-cream"
    >
      <slot name="heading">{{ heading }}</slot>
    </component>

    <p v-if="sub" class="mt-3 font-serif italic text-[1.05rem] leading-relaxed text-cream-muted">
      {{ sub }}
    </p>
  </div>
</template>
