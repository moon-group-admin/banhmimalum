<script setup lang="ts">
import type { Category, CategoryId, Lang } from './content'

defineProps<{
  categories: Category[]
  activeId: CategoryId
  lang: Lang
}>()

const emit = defineEmits<{
  'update:activeId': [id: CategoryId]
}>()
</script>

<template>
  <div
    class="flex items-end justify-center overflow-x-auto border-b border-line-soft"
    style="-webkit-overflow-scrolling: touch; scrollbar-width: none;"
    role="tablist"
    aria-label="Kategorie menu"
  >
    <button
      v-for="cat in categories"
      :key="cat.id"
      role="tab"
      :aria-selected="activeId === cat.id"
      class="relative flex shrink-0 items-center gap-2 whitespace-nowrap px-5 py-3 font-sans text-sm font-medium transition-colors duration-300"
      :class="activeId === cat.id ? 'text-gold' : 'text-cream-dim hover:text-cream-muted'"
      @click="emit('update:activeId', cat.id)"
    >
      <span :class="activeId === cat.id ? '' : 'grayscale opacity-60'">{{ cat.emoji }}</span>
      {{ cat.label[lang] }}
      <!-- Active underline -->
      <span
        class="absolute bottom-0 left-0 right-0 h-px origin-center bg-gold transition-transform duration-300"
        :class="activeId === cat.id ? 'scale-x-100' : 'scale-x-0'"
        aria-hidden="true"
      />
    </button>
  </div>
</template>
