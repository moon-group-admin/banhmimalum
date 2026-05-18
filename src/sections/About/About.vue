<script setup lang="ts">
import { computed } from 'vue'
import Container from '@/components/ui/Container.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import AboutLantern from './AboutLantern.vue'
import AboutStats from './AboutStats.vue'
import { aboutContent } from './content'
import { useLang } from '@/composables/useLang'

const { lang } = useLang()
const c = computed(() => aboutContent[lang.value])

const localeMap: Record<typeof lang.value, string> = {
  cs: 'cs-CZ', vi: 'vi-VN', en: 'en-US', uk: 'uk-UA',
}
</script>

<template>
  <section
    id="about"
    class="bg-bg-2 py-[clamp(60px,10vw,140px)]"
    aria-label="O nás"
  >
    <Container>
      <div class="grid items-center gap-[clamp(40px,6vw,80px)] min-[980px]:grid-cols-[1fr_1.1fr]">

        <!-- Left — Lantern -->
        <div class="flex justify-center min-[980px]:justify-end">
          <AboutLantern />
        </div>

        <!-- Right — Story -->
        <div class="flex flex-col gap-7">
          <SectionTitle :eyebrow="c.eyebrow" align="left">
            <template #heading>
              {{ c.headingStart }}
              <span class="font-script text-gold"> {{ c.headingScript }}</span>
            </template>
          </SectionTitle>

          <p class="max-w-[48ch] font-serif italic text-[1.125rem] leading-[1.75] text-cream-muted">
            {{ c.story }}
          </p>

          <AboutStats :stats="c.stats" :locale="localeMap[lang]" />
        </div>

      </div>
    </Container>
  </section>
</template>
