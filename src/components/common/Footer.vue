<script setup lang="ts">
import Container from '@/components/ui/Container.vue'
import SocialLinkItem from '@/components/common/SocialLink.vue'
import { links } from '@/config/links'

const navLinks = [
  { href: '#menu',    label: 'Menu' },
  { href: '#about',   label: 'O nás' },
  { href: '#find-us', label: 'Kde nás najít' },
]
</script>

<template>
  <footer class="relative overflow-hidden border-t border-line-soft bg-bg-3 pb-8 pt-16">
    <!-- Decorative lotus -->
    <div class="pointer-events-none absolute bottom-0 right-0 opacity-[0.04]" aria-hidden="true">
      <svg width="240" height="240" viewBox="0 0 200 200" fill="none">
        <ellipse cx="100" cy="100" rx="18" ry="42" stroke="#d4a843" stroke-width="1" transform="rotate(0 100 100)" />
        <ellipse cx="100" cy="100" rx="18" ry="42" stroke="#d4a843" stroke-width="1" transform="rotate(45 100 100)" />
        <ellipse cx="100" cy="100" rx="18" ry="42" stroke="#d4a843" stroke-width="1" transform="rotate(90 100 100)" />
        <ellipse cx="100" cy="100" rx="18" ry="42" stroke="#d4a843" stroke-width="1" transform="rotate(135 100 100)" />
        <circle cx="100" cy="100" r="7" stroke="#d4a843" stroke-width="1" />
      </svg>
    </div>

    <Container>
      <div class="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <!-- Brand -->
        <div class="max-w-xs">
          <a href="/" aria-label="Bánh Mì Má Lúm — domů" class="inline-flex flex-col leading-none">
            <span class="font-serif text-[11px] uppercase tracking-[0.4em] text-gold">Bánh Mì</span>
            <span class="font-display text-2xl font-medium text-gold">
              Má <span class="font-script">Lúm</span>
            </span>
          </a>
          <p class="mt-4 font-serif italic text-sm leading-relaxed text-cream-dim">
            Autentická vietnamská banh mi v srdci pražské SAPA.
          </p>
        </div>

        <!-- Procházet -->
        <div>
          <p class="mb-4 font-serif text-[11px] uppercase tracking-[0.4em] text-gold">Procházet</p>
          <ul class="flex flex-col gap-2.5" role="list">
            <li v-for="link in navLinks" :key="link.href">
              <a :href="link.href" class="font-sans text-sm text-cream-muted transition-colors duration-300 hover:text-cream">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Kontakt — driven by src/config/links.ts -->
        <div>
          <p class="mb-4 font-serif text-[11px] uppercase tracking-[0.4em] text-gold">Kontakt</p>
          <ul class="flex flex-col gap-3" role="list">
            <li v-for="link in links" :key="link.id">
              <SocialLinkItem :link="link" :show-label="true" :size="15" />
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom row -->
      <div class="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line-soft pt-6 sm:flex-row">
        <p class="font-sans text-xs text-cream-dim">© 2025 Bánh Mì Má Lúm. Všechna práva vyhrazena.</p>
        <a
          href="https://moon-group.io/en"
          target="_blank"
          rel="noopener noreferrer"
          class="font-serif italic text-xs text-cream-dim transition-colors duration-200 hover:text-cream-muted"
        >
          Vyrobeno s ❤ od Moon Group
        </a>
      </div>
    </Container>
  </footer>
</template>
