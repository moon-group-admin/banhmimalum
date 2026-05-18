<script setup lang="ts">
defineProps<{ pinLabel: string }>()
</script>

<template>
  <div class="reveal-scale relative overflow-hidden rounded-[22px]" style="aspect-ratio: 4/3;">
    <!-- Dark-tinted OpenStreetMap fallback -->
    <iframe
      class="map-iframe absolute inset-0 h-full w-full border-0 transition-transform duration-[1800ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:scale-[1.04]"
      src="https://www.openstreetmap.org/export/embed.html?bbox=14.437%2C50.013%2C14.457%2C50.026&layer=mapnik&marker=50.0189%2C14.4498"
      title="Mapa — Bánh Mì Má Lúm, SAPA Praha"
      loading="lazy"
      referrerpolicy="no-referrer"
    />

    <!-- Pin overlay -->
    <div
      class="absolute bottom-4 left-4 flex items-center gap-2 rounded-[10px] border border-gold/30 px-3 py-2"
      style="background: rgba(13,10,6,0.82); backdrop-filter: blur(8px);"
    >
      <span class="font-sans text-[12px] font-medium text-gold">{{ pinLabel }}</span>
    </div>
  </div>
</template>

<style scoped>
.map-iframe {
  /* Dark-tint the map to match the dark theme */
  filter: invert(0.9) hue-rotate(180deg) saturate(0.6) brightness(0.95);
}
</style>
