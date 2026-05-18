<script setup lang="ts">
withDefaults(defineProps<{
  text: string
  align?: 'left' | 'center'
}>(), { align: 'left' })
</script>

<template>
  <p
    class="m-0 font-serif text-[11px] uppercase leading-none tracking-[0.45em] text-gold"
    :class="align === 'center' ? 'text-center' : 'text-left'"
  >
    {{ text }}
  </p>
</template>
