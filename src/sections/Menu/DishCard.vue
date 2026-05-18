<script setup lang="ts">
import AllergenPill from '@/components/ui/AllergenPill.vue'
import type { MenuItem, Lang, MenuStrings } from './content'

defineProps<{
  item: MenuItem
  lang: Lang
  strings: Pick<MenuStrings, 'specialTag' | 'veganTag'>
}>()

const emit = defineEmits<{ openModal: [item: MenuItem] }>()
</script>

<template>
  <article
    class="dish-card group relative cursor-pointer overflow-hidden rounded-[14px] border border-line-soft bg-surface transition-all duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-1 hover:border-gold/45 hover:shadow-warm"
    tabindex="0"
    :aria-label="item.name[lang]"
    @click="emit('openModal', item)"
    @keydown.enter.space.prevent="emit('openModal', item)"
  >
    <!-- Inner glow — fades in on hover -->
    <div
      class="pointer-events-none absolute inset-0 rounded-[14px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      style="background: radial-gradient(ellipse at 50% 0%, rgba(212,168,67,0.09), transparent 65%);"
      aria-hidden="true"
    />

    <div class="relative p-[22px]">
      <!-- Layout: icon | body (always) + side column (desktop only) -->
      <div class="grid grid-cols-[72px_1fr] items-start gap-4 min-[980px]:grid-cols-[72px_1fr_auto]">

        <!-- Icon -->
        <div
          class="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full border border-gold/25 text-[36px] transition-transform duration-300 group-hover:scale-105"
          style="background: radial-gradient(circle at 50% 35%, rgba(212,168,67,0.2), rgba(212,168,67,0.04) 70%);"
          aria-hidden="true"
        >
          {{ item.emoji }}
        </div>

        <!-- Body -->
        <div class="min-w-0">
          <p class="font-display text-[20px] font-medium leading-tight text-cream">
            {{ item.name[lang] }}
          </p>
          <p v-if="lang !== 'vi'" class="mt-0.5 font-serif italic text-[13px] text-cream-dim">
            {{ item.nameVi }}
          </p>
          <p class="mt-2 line-clamp-2 font-sans text-[13.5px] leading-relaxed text-cream-muted">
            {{ item.description[lang] }}
          </p>
          <div v-if="item.allergens.length" class="mt-2.5 flex flex-wrap gap-1.5">
            <AllergenPill v-for="code in item.allergens" :key="code" :code="code" />
          </div>
        </div>

        <!-- Side — desktop only -->
        <div class="hidden flex-col items-end gap-1.5 pt-1 min-[980px]:flex">
          <span v-if="item.special" class="font-serif italic text-[11px] uppercase tracking-widest text-gold">
            {{ strings.specialTag }}
          </span>
          <span v-else-if="item.vegan" class="font-serif italic text-[11px] uppercase tracking-widest text-gold">
            {{ strings.veganTag }}
          </span>
          <span class="font-display text-[22px] font-medium leading-none text-gold">
            {{ item.price }} Kč
          </span>
        </div>
      </div>

      <!-- Mobile bottom row: price + tag -->
      <div class="mt-3 flex items-center justify-between min-[980px]:hidden">
        <span
          v-if="item.special || item.vegan"
          class="font-serif italic text-[11px] uppercase tracking-widest text-gold"
        >
          {{ item.special ? strings.specialTag : strings.veganTag }}
        </span>
        <span v-else />
        <span class="font-display text-[20px] font-medium text-gold">{{ item.price }} Kč</span>
      </div>
    </div>
  </article>
</template>
