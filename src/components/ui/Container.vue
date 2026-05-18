<script setup lang="ts">
withDefaults(defineProps<{
  as?: string
}>(), { as: 'div' })
</script>

<template>
  <component
    :is="as"
    class="mx-auto w-full max-w-[1280px] px-[clamp(18px,4vw,56px)]"
  >
    <slot />
  </component>
</template>
