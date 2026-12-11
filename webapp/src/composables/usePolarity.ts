import { ref } from 'vue'

export type PolarityTheme = 'demon' | 'pearl'

const STORAGE_KEY = 'nz-polarity'

function readInitialPolarity(): PolarityTheme {
  if (typeof window === 'undefined') return 'demon'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'pearl' || saved === 'demon') return saved
  return document.documentElement.classList.contains('light') ? 'pearl' : 'demon'
}

const polarity = ref<PolarityTheme>(readInitialPolarity())

export function applyPolarity(next: PolarityTheme): void {
  polarity.value = next
  if (typeof document !== 'undefined') {
    const root = document.documentElement
    if (next === 'demon') {
      root.classList.add('dark')
      root.classList.remove('light')
    } else {
      root.classList.add('light')
      root.classList.remove('dark')
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]')
    if (themeMeta) {
      themeMeta.setAttribute('content', next === 'demon' ? '#09080A' : '#F6F1E7')
    }
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore storage errors
    }
  }
}

export function togglePolarity(): PolarityTheme {
  const next: PolarityTheme = polarity.value === 'demon' ? 'pearl' : 'demon'
  applyPolarity(next)
  return next
}

export function usePolarity() {
  return {
    polarity,
    applyPolarity,
    togglePolarity
  }
}
