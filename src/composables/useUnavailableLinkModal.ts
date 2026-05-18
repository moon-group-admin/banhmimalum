import { ref } from 'vue'
import type { SocialLink } from '@/config/links'

// Module-level singleton — SocialLink writes, App.vue modal reads
const isOpen      = ref(false)
const pendingLink = ref<SocialLink | null>(null)

function openFor(link: SocialLink) {
  pendingLink.value = link
  isOpen.value = true
}

function close() {
  isOpen.value = false
  // Keep pendingLink until modal finishes closing so the label stays visible
  // during the leave transition; cleared on next openFor call
}

export function useUnavailableLinkModal() {
  return { isOpen, pendingLink, openFor, close }
}
