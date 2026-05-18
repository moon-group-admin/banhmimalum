<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import type { SocialLink } from '@/config/links'
import { useUnavailableLinkModal } from '@/composables/useUnavailableLinkModal'

// Dynamically import only the icons actually used — keeps bundle lean
import {
  Instagram,
  MapPin,
  ShoppingBag,
  Star,
} from 'lucide-vue-next'

const iconComponents: Record<string, unknown> = {
  Instagram,
  MapPin,
  ShoppingBag,
  Star,
}

const props = withDefaults(defineProps<{
  link: SocialLink
  showLabel?: boolean
  size?: number
}>(), {
  showLabel: true,
  size: 16,
})

const { openFor } = useUnavailableLinkModal()

function handleUnavailable() {
  openFor(props.link)
}
</script>

<template>
  <!-- Available link → external anchor -->
  <a
    v-if="link.url !== null"
    :href="link.url"
    target="_blank"
    rel="noopener noreferrer"
    class="social-link inline-flex items-center gap-2 text-cream-muted transition-colors duration-200 hover:text-cream"
    :aria-label="link.label"
  >
    <component
      :is="iconComponents[link.icon]"
      :size="size"
      class="shrink-0"
      aria-hidden="true"
    />
    <span v-if="showLabel" class="font-sans text-sm">{{ link.label }}</span>
  </a>

  <!-- Unavailable link → button that opens the modal -->
  <button
    v-else
    type="button"
    class="social-link inline-flex cursor-pointer items-center gap-2 text-cream-dim transition-colors duration-200 hover:text-cream-muted"
    :aria-label="`${link.label} — nicht verfügbar`"
    @click="handleUnavailable"
  >
    <component
      :is="iconComponents[link.icon]"
      :size="size"
      class="shrink-0 opacity-50"
      aria-hidden="true"
    />
    <span v-if="showLabel" class="font-sans text-sm line-through opacity-50">{{ link.label }}</span>
  </button>
</template>
