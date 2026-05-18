import { ref, watch } from 'vue'

export type Lang = 'cs' | 'vi' | 'en' | 'uk'

const STORAGE_KEY = 'bml-lang'

function readStored(): Lang {
  try {
    const s = localStorage.getItem(STORAGE_KEY)
    if (s === 'cs' || s === 'vi' || s === 'en' || s === 'uk') return s
  } catch { /* ignore */ }
  return 'cs'
}

// Module-level singleton — shared across all components without provide/inject
const lang = ref<Lang>(readStored())

watch(lang, val => {
  try { localStorage.setItem(STORAGE_KEY, val) } catch { /* ignore */ }
})

export function useLang() {
  return { lang }
}
