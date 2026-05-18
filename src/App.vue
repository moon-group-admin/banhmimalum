<script setup lang="ts">
import { computed } from 'vue'
import { useReveal, useParallax } from '@/composables/useReveal'
import { useUnavailableLinkModal } from '@/composables/useUnavailableLinkModal'
import { useLang } from '@/composables/useLang'
import Modal from '@/components/ui/Modal.vue'
import Button from '@/components/ui/Button.vue'
import AppHeader from '@/components/common/Header.vue'
import AppFooter from '@/components/common/Footer.vue'
import HeroSection     from '@/sections/Hero/Hero.vue'
import AssemblySection from '@/sections/Assembly/Assembly.vue'
import MenuSection     from '@/sections/Menu/Menu.vue'
import AboutSection    from '@/sections/About/About.vue'
import FindUsSection   from '@/sections/FindUs/FindUs.vue'

useReveal()
useParallax()

const { lang } = useLang()
const { isOpen, pendingLink, close } = useUnavailableLinkModal()

const modalTitle = computed(() => {
  const titles: Record<string, string> = {
    cs: 'Odkaz není k dispozici',
    vi: 'Liên kết chưa có sẵn',
    en: 'Link not available yet',
    uk: 'Посилання недоступне',
  }
  return titles[lang.value] ?? titles.cs
})

const modalMessage = computed(() => {
  if (!pendingLink.value) return ''
  const name = pendingLink.value.label
  const msgs: Record<string, string> = {
    cs: `Restaurace zatím nepřidala odkaz na ${name}. Zkuste to prosím později.`,
    vi: `Nhà hàng chưa thêm liên kết ${name}. Vui lòng thử lại sau.`,
    en: `This restaurant hasn't added a ${name} link yet. Please check back later.`,
    uk: `Ресторан ще не додав посилання на ${name}. Спробуйте пізніше.`,
  }
  return msgs[lang.value] ?? msgs.cs
})

const closeLabel = computed(() => {
  const labels: Record<string, string> = { cs: 'Zavřít', vi: 'Đóng', en: 'Close', uk: 'Закрити' }
  return labels[lang.value] ?? labels.cs
})
</script>

<template>
  <div class="min-h-screen bg-bg font-sans text-cream antialiased">
    <AppHeader />
    <main>
      <HeroSection />
      <AssemblySection />
      <MenuSection />
      <AboutSection />
      <FindUsSection />
    </main>
    <AppFooter />
  </div>

  <!-- Single global "link not available" modal — written to by any SocialLink -->
  <Modal v-model:open="isOpen">
    <template #title>{{ modalTitle }}</template>
    <p class="font-serif italic text-[1rem] leading-relaxed text-cream-muted">
      {{ modalMessage }}
    </p>
    <div class="mt-6">
      <Button variant="ghost" size="sm" @click="close">
        {{ closeLabel }}
      </Button>
    </div>
  </Modal>
</template>
