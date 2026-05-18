<script setup lang="ts">
import SocialLinkItem from '@/components/common/SocialLink.vue'
import { linksById } from '@/config/links'
import type { FindUsStrings } from './content'

defineProps<{ strings: FindUsStrings }>()

const collageItems = [
  { emoji: '🥖', bg: 'radial-gradient(ellipse at 50% 40%, #8b5523 0%, #2a1005 70%)' },
  { emoji: '🍳', bg: 'radial-gradient(ellipse at 50% 40%, #b87333 0%, #2a1005 70%)' },
  { emoji: '🌿', bg: 'radial-gradient(ellipse at 50% 40%, #2d5a1b 0%, #0a1a05 70%)' },
  { emoji: '☕', bg: 'radial-gradient(ellipse at 50% 40%, #6b3a2a 0%, #1a0a05 70%)' },
]
</script>

<template>
  <div class="social-hub stagger">

    <!-- ── Instagram hero (row-span-2) ── -->
    <div
      class="social-card instagram-card row-span-2 flex flex-col gap-4 rounded-[18px] border border-gold/25 p-6"
      style="background: linear-gradient(135deg, rgba(212,168,67,0.08) 0%, rgba(13,10,6,0.6) 100%);"
    >
      <div class="shimmer" aria-hidden="true" />

      <div class="flex items-center gap-3">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="text-gold" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
        </svg>
        <span class="font-sans text-[10px] uppercase tracking-[0.4em] text-gold/70">Instagram</span>
      </div>

      <div>
        <p class="font-display text-[22px] font-medium italic text-cream">@banhmimalum.praha</p>
        <p class="mt-1 font-serif italic text-[13px] text-cream-dim">{{ strings.instagramMeta }}</p>
      </div>

      <!-- Mini collage -->
      <div class="grid grid-cols-2 gap-1.5">
        <div
          v-for="item in collageItems"
          :key="item.emoji"
          class="collage-item flex aspect-square items-center justify-center rounded-[10px] text-[32px] transition-transform duration-300 hover:-rotate-[4deg] hover:scale-105"
          :style="{ background: item.bg }"
          aria-hidden="true"
        >
          {{ item.emoji }}
        </div>
      </div>

      <!-- Follow CTA — URL comes from src/config/links.ts -->
      <a
        :href="linksById.instagram.url ?? '#'"
        target="_blank"
        rel="noopener noreferrer"
        class="mt-auto font-sans text-[12px] font-medium uppercase tracking-widest text-gold transition-colors duration-200 hover:text-gold-soft"
      >
        {{ strings.followCta }}
      </a>
    </div>

    <!-- ── Menu card ── -->
    <div class="social-card flex flex-col justify-between rounded-[18px] border border-line-soft bg-surface p-5">
      <div class="shimmer" aria-hidden="true" />
      <p class="font-serif text-[11px] uppercase tracking-[0.35em] text-gold/70">Menu</p>
      <p class="mt-2 font-display text-[20px] font-medium text-cream">{{ strings.menuCardTitle }}</p>
      <a
        href="#menu"
        class="mt-4 font-sans text-[12px] font-medium uppercase tracking-widest text-cream-muted transition-colors duration-200 hover:text-cream"
      >
        {{ strings.menuCardCta }}
      </a>
    </div>

    <!-- ── Wolt card (accent red) ── -->
    <div
      class="social-card flex flex-col justify-between rounded-[18px] border border-red/30 p-5"
      style="background: linear-gradient(135deg, rgba(200,75,47,0.12) 0%, rgba(13,10,6,0.6) 100%);"
    >
      <div class="shimmer shimmer-red" aria-hidden="true" />
      <p class="font-serif text-[11px] uppercase tracking-[0.35em] text-red/80">Wolt</p>
      <p class="mt-2 font-display text-[20px] font-medium text-cream">{{ strings.woltCardTitle }}</p>
      <!-- SocialLink: shows modal when wolt.url is null in src/config/links.ts -->
      <SocialLinkItem
        :link="linksById.wolt"
        :show-label="true"
        :size="13"
        class="mt-4 font-sans text-[12px] font-medium uppercase tracking-widest text-red"
      />
    </div>

    <!-- ── Google reviews ── -->
    <div class="social-card flex flex-col justify-between rounded-[18px] border border-line-soft bg-surface p-5">
      <div class="shimmer" aria-hidden="true" />
      <p class="font-serif text-[11px] uppercase tracking-[0.35em] text-gold/70">Google</p>
      <div class="mt-2 flex items-baseline gap-2">
        <span class="font-display text-[32px] font-medium text-gold leading-none">4.8</span>
        <span class="font-display text-[18px] text-gold">★</span>
      </div>
      <p class="mt-1 font-sans text-[12px] text-cream-dim">{{ strings.reviewsCardSub }}</p>
    </div>

    <!-- ── Facebook ── -->
    <div class="social-card flex flex-col justify-between rounded-[18px] border border-line-soft bg-surface p-5">
      <div class="shimmer" aria-hidden="true" />
      <p class="font-serif text-[11px] uppercase tracking-[0.35em] text-gold/70">{{ strings.facebookCardTitle }}</p>
      <p class="mt-2 font-display text-[20px] font-medium text-cream">@banhmimalum</p>
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        class="mt-4 font-sans text-[12px] font-medium uppercase tracking-widest text-cream-muted transition-colors duration-200 hover:text-cream"
      >
        {{ strings.facebookCardCta }}
      </a>
    </div>

  </div>
</template>

<style scoped>
/* ── Grid layout ── */
.social-hub {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: auto auto;
  gap: 16px;
}

/* Instagram spans both rows */
.instagram-card { grid-row: span 2; }

/* ── Shared card hover ── */
.social-card {
  position: relative;
  overflow: hidden;
  transition: transform 0.4s cubic-bezier(0.22, 0.61, 0.36, 1), box-shadow 0.4s ease;
}
.social-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 0 32px -8px rgba(212,168,67,0.18), inset 0 0 0 1px rgba(212,168,67,0.22);
}

/* Gold corner notches */
.social-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 14px; height: 14px;
  border-top: 1.5px solid rgba(212,168,67,0.5);
  border-left: 1.5px solid rgba(212,168,67,0.5);
  border-radius: 2px 0 0 0;
  pointer-events: none;
  transition: border-color 0.3s ease;
}
.social-card::after {
  content: '';
  position: absolute;
  bottom: 0; right: 0;
  width: 14px; height: 14px;
  border-bottom: 1.5px solid rgba(212,168,67,0.5);
  border-right:  1.5px solid rgba(212,168,67,0.5);
  border-radius: 0 0 2px 0;
  pointer-events: none;
  transition: border-color 0.3s ease;
}
.social-card:hover::before,
.social-card:hover::after { border-color: rgba(212,168,67,0.9); }

/* One-pass diagonal shimmer on hover */
.shimmer {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    105deg,
    transparent 35%,
    rgba(212,168,67,0.12) 50%,
    transparent 65%
  );
  transform: translateX(-120%);
  pointer-events: none;
}
.shimmer-red {
  background: linear-gradient(
    105deg,
    transparent 35%,
    rgba(200,75,47,0.14) 50%,
    transparent 65%
  );
}
.social-card:hover .shimmer {
  animation: shimmerPass 1.1s ease forwards;
}
@keyframes shimmerPass {
  from { transform: translateX(-120%); }
  to   { transform: translateX(220%); }
}

/* ── Responsive ── */
@media (max-width: 979px) {
  .social-hub {
    grid-template-columns: 1fr 1fr;
  }
  /* Instagram spans both columns at top */
  .instagram-card {
    grid-column: span 2;
    grid-row: span 1;
  }
}

@media (max-width: 600px) {
  .social-hub { grid-template-columns: 1fr; }
  .instagram-card { grid-column: span 1; }
}

@media (prefers-reduced-motion: reduce) {
  .social-card { transition: none; }
  .social-card:hover { transform: none; }
  .social-card:hover .shimmer { animation: none; }
}
</style>
