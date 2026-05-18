<script setup lang="ts">
import SocialLinkItem from '@/components/common/SocialLink.vue'
import { linksById } from '@/config/links'
import type { FindUsStrings } from './content'

defineProps<{ strings: FindUsStrings }>()
</script>

<template>
  <div class="reveal rounded-[22px] border border-line-soft bg-surface p-[38px]">
    <div class="flex flex-col divide-y divide-line-soft">

      <!-- Address — opens Google Maps (from links.ts) -->
      <div class="flex items-center gap-4 py-5 pt-0">
        <div
          class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/25 text-xl"
          style="background: radial-gradient(circle at 50% 35%, rgba(212,168,67,0.18), rgba(212,168,67,0.04) 70%);"
          aria-hidden="true"
        >📍</div>
        <div class="min-w-0">
          <p class="font-serif text-[11px] uppercase italic tracking-[0.3em] text-cream-dim">
            {{ strings.addressLabel }}
          </p>
          <SocialLinkItem
            :link="linksById.address"
            :show-label="true"
            :size="0"
            class="mt-0.5 font-display text-[18px] font-medium"
          />
        </div>
      </div>

      <!-- Phone — plain tel link (not in the 5 social links) -->
      <div class="flex items-center gap-4 py-5">
        <div
          class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/25 text-xl"
          style="background: radial-gradient(circle at 50% 35%, rgba(212,168,67,0.18), rgba(212,168,67,0.04) 70%);"
          aria-hidden="true"
        >📞</div>
        <div class="min-w-0">
          <p class="font-serif text-[11px] uppercase italic tracking-[0.3em] text-cream-dim">
            {{ strings.phoneLabel }}
          </p>
          <a
            href="tel:+420775464124"
            class="mt-0.5 font-display text-[18px] font-medium text-cream transition-colors duration-200 hover:text-gold"
          >+420 775 464 124</a>
        </div>
      </div>

      <!-- Hours — no link -->
      <div class="flex items-center gap-4 py-5">
        <div
          class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/25 text-xl"
          style="background: radial-gradient(circle at 50% 35%, rgba(212,168,67,0.18), rgba(212,168,67,0.04) 70%);"
          aria-hidden="true"
        >🕒</div>
        <div class="min-w-0">
          <p class="font-serif text-[11px] uppercase italic tracking-[0.3em] text-cream-dim">
            {{ strings.hoursLabel }}
          </p>
          <p class="mt-0.5 font-display text-[18px] font-medium text-cream">
            {{ strings.hoursValue }}
          </p>
        </div>
      </div>

      <!-- Online order — Wolt (from links.ts; shows modal if url is null) -->
      <div class="flex items-center gap-4 py-5 pb-0">
        <div
          class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/25 text-xl"
          style="background: radial-gradient(circle at 50% 35%, rgba(212,168,67,0.18), rgba(212,168,67,0.04) 70%);"
          aria-hidden="true"
        >🛵</div>
        <div class="min-w-0">
          <p class="font-serif text-[11px] uppercase italic tracking-[0.3em] text-cream-dim">
            {{ strings.orderLabel }}
          </p>
          <SocialLinkItem
            :link="linksById.wolt"
            :show-label="true"
            :size="0"
            class="mt-0.5 font-display text-[18px] font-medium"
          />
        </div>
      </div>

    </div>
  </div>
</template>
