<template>
  <div
    class="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
    aria-hidden="true"
  >
    <span class="font-sans text-[10px] uppercase tracking-[0.4em] text-cream-dim">Scroll</span>
    <div class="relative h-12 w-px overflow-hidden bg-cream-dim/20">
      <div class="scroll-bar absolute inset-x-0 top-0 h-full bg-gold" />
    </div>
  </div>
</template>

<style scoped>
.scroll-bar {
  animation: scrollDrop 2s cubic-bezier(0.22, 0.61, 0.36, 1) infinite;
}
@keyframes scrollDrop {
  0%   { transform: translateY(-100%); }
  50%  { transform: translateY(0); }
  100% { transform: translateY(100%); }
}
@media (prefers-reduced-motion: reduce) {
  .scroll-bar { animation: none; opacity: 0.4; }
}
</style>
