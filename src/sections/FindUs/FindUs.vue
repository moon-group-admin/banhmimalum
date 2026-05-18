<script setup lang="ts">
import { ref, computed } from 'vue'
import Container from '@/components/ui/Container.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import FindUsInfoCard from './FindUsInfoCard.vue'
import FindUsMap from './FindUsMap.vue'
import FindUsSocialHub from './FindUsSocialHub.vue'
import { findUsStrings } from './content'
import { useLang } from '@/composables/useLang'

const { lang } = useLang()
const s = computed(() => findUsStrings[lang.value])
</script>

<template>
  <section
    id="find-us"
    class="bg-bg-3 py-[clamp(60px,10vw,140px)]"
    aria-labelledby="find-us-heading"
  >
    <Container>
      <!-- Section head -->
      <SectionTitle :eyebrow="s.eyebrow" :sub="s.sub" align="center" class="mb-14">
        <template #heading>
          <span id="find-us-heading">
            {{ s.headingStart }}
            <span class="font-script text-gold"> {{ s.headingScript }}</span>
          </span>
        </template>
      </SectionTitle>

      <!-- Info + Map row -->
      <div class="grid items-start gap-8 min-[980px]:grid-cols-[1fr_1.3fr]">
        <FindUsInfoCard :strings="s" />
        <FindUsMap :pin-label="s.mapPin" />
      </div>

      <!-- Social hub -->
      <div class="mt-10">
        <FindUsSocialHub :strings="s" />
      </div>
    </Container>
  </section>
</template>
