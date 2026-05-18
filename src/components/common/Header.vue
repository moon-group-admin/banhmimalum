<script setup lang="ts">
import { ref } from 'vue'
import Container from '@/components/ui/Container.vue'
import SocialLinkItem from '@/components/common/SocialLink.vue'
import { useLang } from '@/composables/useLang'
import { linksById } from '@/config/links'

const { lang: activeLang } = useLang()
const drawerOpen = ref(false)

const langs = [
  { code: 'cs' as const, flag: '🇨🇿', label: 'Čeština' },
  { code: 'vi' as const, flag: '🇻🇳', label: 'Tiếng Việt' },
  { code: 'en' as const, flag: '🇬🇧', label: 'English' },
  { code: 'uk' as const, flag: '🇺🇦', label: 'Українська' },
]

const navLinks = [
  { href: '#menu',    label: 'Menu' },
  { href: '#about',   label: 'O nás' },
  { href: '#find-us', label: 'Kde nás najít' },
]

function setLang(code: typeof activeLang.value) {
  activeLang.value = code  // updates localStorage via useLang watcher
}
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-line-soft"
    style="background: rgba(13,10,6,0.78); backdrop-filter: blur(12px);"
  >
    <Container
      as="nav"
      aria-label="Hlavní navigace"
      class="flex items-center justify-between py-4"
    >
      <!-- Logo -->
      <a href="/" aria-label="Bánh Mì Má Lúm — domů" class="flex flex-col leading-none">
        <span class="font-serif text-[11px] uppercase tracking-[0.4em] text-gold">Bánh Mì</span>
        <span class="font-display text-xl font-medium text-gold">
          Má <span class="font-script">Lúm</span>
        </span>
      </a>

      <!-- Desktop anchor links -->
      <ul class="hidden items-center gap-8 min-[980px]:flex" role="list">
        <li v-for="link in navLinks" :key="link.href">
          <a
            :href="link.href"
            class="relative font-sans text-sm font-medium text-cream-muted transition-colors duration-300 hover:text-cream"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <!-- Right cluster -->
      <div class="flex items-center gap-3">
        <!-- Language pill -->
        <div
          class="hidden items-center gap-0.5 rounded-full border border-line-soft bg-bg-2 p-1 sm:flex"
          role="group"
          aria-label="Výběr jazyka"
        >
          <button
            v-for="lang in langs"
            :key="lang.code"
            class="flex h-7 w-7 items-center justify-center rounded-full text-sm transition-all duration-200"
            :class="activeLang === lang.code ? 'bg-gold/20 ring-1 ring-gold/60' : 'hover:bg-line-soft'"
            :aria-label="lang.label"
            :aria-pressed="activeLang === lang.code"
            @click="setLang(lang.code)"
          >
            {{ lang.flag }}
          </button>
        </div>

        <!-- Wolt CTA — driven by src/config/links.ts -->
        <SocialLinkItem
          :link="linksById.wolt"
          :show-label="true"
          :size="14"
          class="rounded-full bg-red px-4 py-2 text-cream hover:bg-red-deep"
        />

        <!-- Hamburger -->
        <button
          class="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-line-soft min-[980px]:hidden"
          :aria-expanded="drawerOpen"
          aria-controls="mobile-drawer"
          aria-label="Otevřít navigaci"
          @click="drawerOpen = !drawerOpen"
        >
          <span class="block h-px w-5 bg-cream transition-transform duration-300"
            :class="drawerOpen ? 'translate-y-[3.5px] rotate-45' : ''" />
          <span class="block h-px w-5 bg-cream transition-opacity duration-300"
            :class="drawerOpen ? 'opacity-0' : ''" />
          <span class="block h-px w-5 bg-cream transition-transform duration-300"
            :class="drawerOpen ? '-translate-y-[3.5px] -rotate-45' : ''" />
        </button>
      </div>
    </Container>

    <!-- Mobile drawer -->
    <div
      id="mobile-drawer"
      class="overflow-hidden transition-[max-height] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] min-[980px]:hidden"
      :class="drawerOpen ? 'max-h-72' : 'max-h-0'"
    >
      <div class="border-t border-line-soft px-6 py-6">
        <ul class="flex flex-col gap-4" role="list">
          <li v-for="link in navLinks" :key="link.href">
            <a
              :href="link.href"
              class="font-display text-2xl font-medium text-cream"
              @click="drawerOpen = false"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
        <div class="mt-5 flex items-center gap-2" role="group" aria-label="Výběr jazyka">
          <button
            v-for="lang in langs"
            :key="lang.code"
            class="flex h-9 w-9 items-center justify-center rounded-full text-lg transition-all duration-200"
            :class="activeLang === lang.code ? 'bg-gold/20 ring-1 ring-gold/60' : 'border border-line-soft'"
            :aria-label="lang.label"
            :aria-pressed="activeLang === lang.code"
            @click="setLang(lang.code)"
          >
            {{ lang.flag }}
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
