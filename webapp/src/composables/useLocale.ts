import { ref, computed } from 'vue'
import { messages, type Locale } from '@/i18n/messages'

const STORAGE_KEY = 'nz-locale'

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'zh'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'en' || saved === 'zh') return saved
  return 'zh'
}

const locale = ref<Locale>(readInitialLocale())

export function applyLocale(next: Locale): void {
  locale.value = next
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next === 'en' ? 'en' : 'zh-CN'
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore storage errors
    }
  }
}

export function toggleLocale(): Locale {
  const next: Locale = locale.value === 'zh' ? 'en' : 'zh'
  applyLocale(next)
  return next
}

export function useLocale() {
  const isEn = computed(() => locale.value === 'en')
  const t = computed(() => messages[locale.value])

  return {
    locale,
    isEn,
    t,
    applyLocale,
    toggleLocale
  }
}
