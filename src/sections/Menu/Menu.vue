<script setup lang="ts">
import { ref, computed } from 'vue'
import Container from '@/components/ui/Container.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import MenuTabs from './MenuTabs.vue'
import DishCard from './DishCard.vue'
import DishModal from './DishModal.vue'
import { MENU, categories, menuStrings, type CategoryId, type MenuItem } from './content'
import { useLang } from '@/composables/useLang'

const { lang } = useLang()
const activeCategory = ref<CategoryId>('banhmi')
const modalItem = ref<MenuItem | null>(null)
const modalOpen = ref(false)

const strings = computed(() => menuStrings[lang.value])
const visibleItems = computed(() => MENU.filter(i => i.cat === activeCategory.value))

function openModal(item: MenuItem) {
  modalItem.value = item
  modalOpen.value = true
}

function closeModal() {
  modalOpen.value = false
  // Keep item alive during the 350ms close animation, then clear
  setTimeout(() => { modalItem.value = null }, 400)
}
</script>

<template>
  <section
    id="menu"
    class="bg-bg py-[clamp(60px,10vw,140px)]"
  >
    <Container>
      <SectionTitle
        :eyebrow="strings.eyebrow"
        :sub="strings.sub"
        align="center"
        class="mb-10"
      >
        <template #heading>
          <span id="menu-heading">
            {{ strings.headingStart }}
            <span class="font-script text-gold"> {{ strings.headingScript }}</span>
          </span>
        </template>
      </SectionTitle>

      <MenuTabs
        v-model:active-id="activeCategory"
        :categories="categories"
        :lang="lang"
        class="mb-8"
      />

      <div class="grid grid-cols-1 gap-[22px] min-[980px]:grid-cols-2">
        <DishCard
          v-for="item in visibleItems"
          :key="item.id"
          :item="item"
          :lang="lang"
          :strings="strings"
          @open-modal="openModal"
        />
      </div>
    </Container>

    <DishModal
      :item="modalItem"
      :lang="lang"
      :open="modalOpen"
      :strings="strings"
      @close="closeModal"
    />
  </section>
</template>
