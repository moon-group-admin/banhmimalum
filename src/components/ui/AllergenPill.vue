<script setup lang="ts">
const props = defineProps<{ code: 'G' | 'L' | 'E' | 'N' }>()

const labels: Record<typeof props.code, string> = {
  G: 'Lepek', L: 'Laktóza', E: 'Vejce', N: 'Ořechy',
}
const bg: Record<typeof props.code, string> = {
  G: 'bg-allergen-g',
  L: 'bg-allergen-l',
  E: 'bg-allergen-e',
  N: 'bg-allergen-n',
}
</script>

<template>
  <span
    class="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full text-[10px] font-bold text-white"
    :class="bg[code]"
    :title="labels[code]"
    :aria-label="labels[code]"
  >
    {{ code }}
  </span>
</template>
