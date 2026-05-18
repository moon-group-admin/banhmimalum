<template>
  <div class="hero-frame pointer-events-none absolute inset-4 z-0 md:inset-8" aria-hidden="true">
    <svg class="h-full w-full" viewBox="0 0 960 640" preserveAspectRatio="none" fill="none">
      <defs>
        <linearGradient id="hfGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stop-color="#a07f2a" stop-opacity="0.5" />
          <stop offset="50%"  stop-color="#e8c66a" stop-opacity="0.85" />
          <stop offset="100%" stop-color="#a07f2a" stop-opacity="0.4" />
        </linearGradient>
      </defs>

      <!-- Outer frame -->
      <rect x="0" y="0" width="960" height="640" rx="20" stroke="url(#hfGold)" stroke-width="1" />
      <!-- Inner frame -->
      <rect x="10" y="10" width="940" height="620" rx="14" stroke="url(#hfGold)" stroke-width="0.5" stroke-opacity="0.4" />

      <!-- Corner lotus — top-left -->
      <g transform="translate(0,0)" opacity="0.75">
        <path d="M0,0 Q12,-20 0,-36 Q-12,-20 0,0" stroke="#d4a843" stroke-width="0.8" />
        <path d="M0,0 Q20,-12 36,0 Q20,12 0,0"  stroke="#d4a843" stroke-width="0.8" />
        <circle r="2.5" fill="#d4a843" opacity="0.7" />
      </g>
      <!-- top-right -->
      <g transform="translate(960,0)" opacity="0.75">
        <path d="M0,0 Q12,-20 0,-36 Q-12,-20 0,0"  stroke="#d4a843" stroke-width="0.8" />
        <path d="M0,0 Q-20,-12 -36,0 Q-20,12 0,0" stroke="#d4a843" stroke-width="0.8" />
        <circle r="2.5" fill="#d4a843" opacity="0.7" />
      </g>
      <!-- bottom-left -->
      <g transform="translate(0,640)" opacity="0.75">
        <path d="M0,0 Q12,20 0,36 Q-12,20 0,0"  stroke="#d4a843" stroke-width="0.8" />
        <path d="M0,0 Q20,-12 36,0 Q20,12 0,0"  stroke="#d4a843" stroke-width="0.8" />
        <circle r="2.5" fill="#d4a843" opacity="0.7" />
      </g>
      <!-- bottom-right -->
      <g transform="translate(960,640)" opacity="0.75">
        <path d="M0,0 Q12,20 0,36 Q-12,20 0,0"   stroke="#d4a843" stroke-width="0.8" />
        <path d="M0,0 Q-20,-12 -36,0 Q-20,12 0,0" stroke="#d4a843" stroke-width="0.8" />
        <circle r="2.5" fill="#d4a843" opacity="0.7" />
      </g>

      <!-- Top-center ornament -->
      <g transform="translate(480,0)" opacity="0.55">
        <path d="M0,-8 Q5,-16 0,-22 Q-5,-16 0,-8" stroke="#d4a843" stroke-width="0.7" />
        <circle cy="-8" r="1.5" fill="#d4a843" />
      </g>
      <!-- Bottom-center ornament -->
      <g transform="translate(480,640)" opacity="0.55">
        <path d="M0,8 Q5,16 0,22 Q-5,16 0,8" stroke="#d4a843" stroke-width="0.7" />
        <circle cy="8" r="1.5" fill="#d4a843" />
      </g>
    </svg>
  </div>
</template>
