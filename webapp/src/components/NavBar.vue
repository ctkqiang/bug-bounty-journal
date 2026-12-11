<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { usePolarity } from '@/composables/usePolarity'
import { useLocale } from '@/composables/useLocale'
import '@/styles/navbar.css'

const route = useRoute()
const { polarity, togglePolarity } = usePolarity()
const { locale, t, toggleLocale } = useLocale()

const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)
const scrollProgress = ref(0)

const navLinks = computed(() => [
  { label: t.value.nav.home, en: 'Archive', to: '/' },
  { label: t.value.nav.incidents, en: 'Incidents', to: '/incidents' },
  { label: t.value.nav.projects, en: 'Arsenal', to: '/projects' },
  { label: t.value.nav.tutorials, en: 'Manuals', to: '/tutorials' },
  { label: t.value.nav.blog, en: 'Notes', to: '/blog' },
  { label: t.value.nav.compliance, en: 'Law', to: '/compliance' }
])

function isActive(path: string): boolean {
  if (path === '/') return route.path === '/' || route.path.startsWith('/case/')
  return route.path.startsWith(path)
}

function openPalette() {
  window.dispatchEvent(new CustomEvent('nz:open-palette'))
}

function handleScroll() {
  const y = window.scrollY
  isScrolled.value = y > 24
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0
}

watch(
  () => route.path,
  () => {
    isMobileMenuOpen.value = false
    scrollProgress.value = 0
  }
)

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="nz-nav" :class="{ 'is-scrolled': isScrolled }">
    <div class="nz-container nz-nav__inner">
      <RouterLink to="/" class="nz-nav__brand" :aria-label="t.brand.name">
        <span class="seal-stamp seal-stamp--brand">吒</span>
        <span class="nz-nav__brand-copy">
          <span class="nz-nav__brand-title">{{ t.brand.name }}</span>
          <span class="nz-nav__brand-sub">{{ t.brand.sub }}</span>
        </span>
      </RouterLink>

      <nav class="nz-nav__links" aria-label="Main Navigation">
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="nz-nav__link"
          :class="{ 'is-active': isActive(link.to) }"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <div class="nz-nav__actions">
        <button
          type="button"
          class="nz-nav__cmd"
          :title="t.nav.searchTitle"
          @click="openPalette"
        >
          <i class="fas fa-magnifying-glass"></i>
          <span class="nz-nav__cmd-text">{{ t.nav.search }}</span>
          <kbd>⌘K</kbd>
        </button>

        <button
          type="button"
          class="nz-nav__locale"
          :title="t.nav.localeSwitchTitle"
          @click="toggleLocale"
        >
          <span :class="{ 'is-on': locale === 'zh' }">中</span>
          <span class="nz-nav__locale-sep">/</span>
          <span :class="{ 'is-on': locale === 'en' }">EN</span>
        </button>

        <button
          type="button"
          class="nz-nav__polarity"
          :title="polarity === 'demon' ? t.nav.polarityTitleDemon : t.nav.polarityTitlePearl"
          @click="togglePolarity"
        >
          <svg viewBox="0 0 40 40" class="nz-nav__taiji" aria-hidden="true">
            <circle cx="20" cy="20" r="17" fill="none" stroke="var(--bronze)" stroke-width="1.3" />
            <path
              d="M20 3 A17 17 0 0 1 20 37 A8.5 8.5 0 0 1 20 20 A8.5 8.5 0 0 0 20 3 Z"
              fill="var(--cinnabar)"
              fill-opacity="0.9"
            />
            <path
              d="M20 37 A17 17 0 0 1 20 3 A8.5 8.5 0 0 1 20 20 A8.5 8.5 0 0 0 20 37 Z"
              fill="var(--pearl)"
              fill-opacity="0.85"
            />
            <circle cx="20" cy="11.5" r="2.6" fill="var(--background)" />
            <circle cx="20" cy="28.5" r="2.6" fill="var(--background)" />
          </svg>
          <span class="nz-nav__polarity-label">
            {{ polarity === 'demon' ? t.nav.demon : t.nav.pearl }}
          </span>
        </button>

        <button
          type="button"
          class="nz-nav__menu-btn"
          :aria-expanded="isMobileMenuOpen"
          :aria-label="t.nav.menuAria"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <i :class="isMobileMenuOpen ? 'fas fa-xmark' : 'fas fa-bars'"></i>
        </button>
      </div>
    </div>

    <!-- Mobile Drawer -->
    <div v-if="isMobileMenuOpen" class="nz-nav__drawer">
      <div class="nz-container nz-nav__drawer-inner">
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="nz-nav__drawer-link"
          :class="{ 'is-active': isActive(link.to) }"
        >
          <span>{{ link.label }}</span>
          <span class="nz-nav__drawer-en">{{ link.en }}</span>
        </RouterLink>
      </div>
    </div>

    <!-- 1.5px Editorial Scroll Hairline -->
    <div class="nz-nav__progress" aria-hidden="true">
      <div class="nz-nav__progress-bar" :style="{ width: `${scrollProgress}%` }"></div>
    </div>
  </header>
</template>
