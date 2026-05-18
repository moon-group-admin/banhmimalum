<template>
  <div class="lantern-root" aria-hidden="true">
    <div class="lantern-aura" />
    <svg
      class="lantern-svg"
      width="240"
      height="390"
      viewBox="0 0 240 390"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="lBodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stop-color="#e8c66a" />
          <stop offset="42%"  stop-color="#d4651f" />
          <stop offset="100%" stop-color="#8b2a14" />
        </linearGradient>
        <radialGradient id="lInnerGlow" cx="50%" cy="38%" r="52%">
          <stop offset="0%"   stop-color="#fde7a8" stop-opacity="0.65" />
          <stop offset="100%" stop-color="#fde7a8" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- Cord -->
      <line x1="120" y1="0" x2="120" y2="26" stroke="#8a7040" stroke-width="2" stroke-linecap="round" />

      <!-- Top brass cap -->
      <ellipse cx="120" cy="30"  rx="30" ry="9"  fill="#c9a84c" />
      <rect    x="94"  y="29"    width="52" height="14" rx="4" fill="#c9a84c" />
      <ellipse cx="120" cy="43"  rx="30" ry="6"  fill="#b8962a" />

      <!-- Body -->
      <ellipse cx="120" cy="205" rx="74" ry="142" fill="url(#lBodyGrad)" />
      <!-- Inner glow -->
      <ellipse cx="120" cy="195" rx="68" ry="132" fill="url(#lInnerGlow)" />

      <!-- 6 vertical ribs -->
      <g stroke="#000000" stroke-width="1.2" opacity="0.18" fill="none">
        <path d="M120,63 Q158,205 120,347" />
        <path d="M120,63 Q82,205  120,347" />
        <path d="M102,66 Q50,205  102,344" />
        <path d="M138,66 Q190,205 138,344" />
        <path d="M80,82  Q36,205  80,328" />
        <path d="M160,82 Q204,205 160,328" />
      </g>

      <!-- 3 horizontal hoops -->
      <g stroke="#c9a84c" stroke-width="2" fill="none" opacity="0.65">
        <ellipse cx="120" cy="133" rx="66"  ry="13" />
        <ellipse cx="120" cy="205" rx="74"  ry="14" />
        <ellipse cx="120" cy="277" rx="66"  ry="13" />
      </g>

      <!-- Calligraphy strokes -->
      <g stroke="#fde7a8" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.6">
        <line x1="106" y1="178" x2="134" y2="178" />
        <line x1="120" y1="168" x2="120" y2="232" />
        <path d="M108,195 Q120,188 132,195" />
        <path d="M106,214 Q120,224 134,214" />
      </g>

      <!-- Bottom cap -->
      <ellipse cx="120" cy="347" rx="30" ry="6"  fill="#b8962a" />
      <rect    x="94"  y="347"   width="52" height="14" rx="4" fill="#c9a84c" />
      <ellipse cx="120" cy="361" rx="30" ry="9"  fill="#b8962a" />

      <!-- 5 tassel strands -->
      <g stroke="#c84b2f" stroke-width="1.8" stroke-linecap="round" fill="none">
        <path d="M102,370 Q96,380  94,392"  opacity="0.85" />
        <path d="M110,370 Q106,381 105,392" />
        <path d="M120,372 Q120,383 120,394" />
        <path d="M130,370 Q134,381 135,392" />
        <path d="M138,370 Q144,380 146,392" opacity="0.85" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.lantern-root {
  position: relative;
  display: inline-flex;
  justify-content: center;
  /* Parallax: JS will set --parallax-y once the motion system is built */
  translate: 0 var(--parallax-y, 0px);
}

.lantern-aura {
  position: absolute;
  inset: -20% -30%;
  border-radius: 50%;
  background: radial-gradient(ellipse at 50% 50%, rgba(212,168,67,0.18), transparent 70%);
  animation: lanternGlow 4s ease-in-out infinite alternate;
  pointer-events: none;
}

.lantern-svg {
  transform-origin: 50% 0%;
  animation: lanternSway 7s ease-in-out infinite;
  filter: drop-shadow(0 12px 32px rgba(212,168,67,0.2));
}

@keyframes lanternSway {
  0%, 100% { transform: rotate(-1.2deg); }
  50%       { transform: rotate( 1.2deg); }
}

@keyframes lanternGlow {
  from { opacity: 0.55; transform: scale(0.97); }
  to   { opacity: 1;    transform: scale(1.03); }
}

@media (prefers-reduced-motion: reduce) {
  .lantern-svg  { animation: none; }
  .lantern-aura { animation: none; }
}
</style>
