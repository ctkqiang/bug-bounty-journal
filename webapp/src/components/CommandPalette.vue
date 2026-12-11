<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { cases } from '@/data/cases'
import { incidents } from '@/data/incidents'
import { tutorials } from '@/data/tutorials'
import { blogPosts } from '@/data/blog'
import { projects } from '@/data/projects'
import { usePolarity } from '@/composables/usePolarity'
import { useLocale } from '@/composables/useLocale'
import {
  caseEnOverlays,
  incidentEnOverlays,
  tutorialEnOverlays,
  blogEnOverlays
} from '@/i18n/content'

const isOpen = ref(false)
const query = ref('')
const activeIdx = ref(0)
const inputRef = ref<HTMLInputElement | null>(null)

const router = useRouter()
const { polarity, togglePolarity } = usePolarity()
const { locale, isEn, t, toggleLocale } = useLocale()

interface PaletteItem {
  id: string
  group: string
  title: string
  subtitle: string
  badge?: string
  action: () => void
}

function open() {
  isOpen.value = true
  query.value = ''
  activeIdx.value = 0
  nextTick(() => inputRef.value?.focus())
}

function close() {
  isOpen.value = false
}

const allItems = computed<PaletteItem[]>(() => {
  const p = t.value.palette
  const list: PaletteItem[] = [
    {
      id: 'ritual-polarity',
      group: p.ritualGroup,
      title: polarity.value === 'demon' ? p.switchToPearl : p.switchToDemon,
      subtitle: p.polaritySub,
      badge: polarity.value === 'demon' ? t.value.nav.pearl : t.value.nav.demon,
      action: () => {
        togglePolarity()
        close()
      }
    },
    {
      id: 'ritual-locale',
      group: p.ritualGroup,
      title: p.switchLocaleTitle,
      subtitle: p.switchLocaleSub,
      badge: locale.value === 'zh' ? 'EN' : '中',
      action: () => {
        toggleLocale()
        close()
      }
    },
    {
      id: 'nav-home',
      group: p.navGroup,
      title: p.navHomeTitle,
      subtitle: p.navHomeSub,
      badge: 'HOME',
      action: () => { router.push('/'); close() }
    },
    {
      id: 'nav-incidents',
      group: p.navGroup,
      title: p.navIncidentsTitle,
      subtitle: p.navIncidentsSub,
      badge: 'OPS',
      action: () => { router.push('/incidents'); close() }
    },
    {
      id: 'nav-projects',
      group: p.navGroup,
      title: p.navProjectsTitle,
      subtitle: `${projects.length} ${p.navProjectsSub}`,
      badge: 'REPOS',
      action: () => { router.push('/projects'); close() }
    },
    {
      id: 'nav-tutorials',
      group: p.navGroup,
      title: p.navTutorialsTitle,
      subtitle: p.navTutorialsSub,
      badge: 'MANUALS',
      action: () => { router.push('/tutorials'); close() }
    },
    {
      id: 'nav-blog',
      group: p.navGroup,
      title: p.navBlogTitle,
      subtitle: `${blogPosts.length} ${p.navBlogSub}`,
      badge: 'NOTES',
      action: () => { router.push('/blog'); close() }
    },
    {
      id: 'nav-compliance',
      group: p.navGroup,
      title: p.navComplianceTitle,
      subtitle: p.navComplianceSub,
      badge: 'LAW',
      action: () => { router.push('/compliance'); close() }
    }
  ]

  for (const c of cases) {
    const en = isEn.value ? caseEnOverlays[c.id] : undefined
    const title = en?.title ?? c.title
    const desc = en?.description ?? c.description
    list.push({
      id: `case-${c.id}`,
      group: p.caseGroup,
      title: c.cnvdId ? `${c.cnvdId} · ${title}` : title,
      subtitle: `${en?.target ?? c.target} · ${c.date} · ${desc.slice(0, 52)}`,
      badge: c.severity.toUpperCase(),
      action: () => { router.push(`/case/${c.id}`); close() }
    })
  }

  for (const inc of incidents) {
    const en = isEn.value ? incidentEnOverlays[inc.id] : undefined
    list.push({
      id: `inc-${inc.id}`,
      group: p.incidentGroup,
      title: en?.title ?? inc.title,
      subtitle: `${inc.date} · ${(en?.description ?? inc.description).slice(0, 54)}`,
      badge: isEn.value ? 'OPS' : '实战',
      action: () => { router.push('/incidents'); close() }
    })
  }

  for (const tut of tutorials) {
    const en = isEn.value ? tutorialEnOverlays[tut.id] : undefined
    list.push({
      id: `tut-${tut.id}`,
      group: p.tutorialGroup,
      title: en?.title ?? tut.title,
      subtitle: `${en?.category ?? tut.category} · ${en?.duration ?? tut.duration}`,
      badge: isEn.value ? 'GUIDE' : '教程',
      action: () => { router.push(`/tutorials/${tut.id}`); close() }
    })
  }

  for (const post of blogPosts) {
    const en = isEn.value ? blogEnOverlays[post.id] : undefined
    list.push({
      id: `blog-${post.id}`,
      group: p.blogGroup,
      title: en?.title ?? post.title,
      subtitle: `${post.date} · ${post.readTime}`,
      badge: isEn.value ? 'NOTE' : '札记',
      action: () => { router.push(`/blog/${post.id}`); close() }
    })
  }

  for (const proj of projects.slice(0, 12)) {
    list.push({
      id: `proj-${proj.id}`,
      group: p.projectGroup,
      title: proj.name,
      subtitle: proj.description,
      badge: proj.language ?? 'REPO',
      action: () => {
        window.open(proj.url, '_blank', 'noopener,noreferrer')
        close()
      }
    })
  }

  return list
})

const filteredItems = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return allItems.value.slice(0, 14)
  return allItems.value
    .filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.badge?.toLowerCase().includes(q) ?? false)
    )
    .slice(0, 18)
})

watch(query, () => {
  activeIdx.value = 0
})

function handleGlobalKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (isOpen.value) close()
    else open()
    return
  }
  if (!isOpen.value) return
  if (e.key === 'Escape') {
    e.preventDefault()
    close()
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIdx.value = (activeIdx.value + 1) % Math.max(filteredItems.value.length, 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    const len = Math.max(filteredItems.value.length, 1)
    activeIdx.value = (activeIdx.value - 1 + len) % len
  } else if (e.key === 'Enter') {
    e.preventDefault()
    filteredItems.value[activeIdx.value]?.action()
  }
}

function handleOpenEvent() {
  open()
}

onMounted(() => {
  window.addEventListener('keydown', handleGlobalKeydown)
  window.addEventListener('nz:open-palette', handleOpenEvent)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleGlobalKeydown)
  window.removeEventListener('nz:open-palette', handleOpenEvent)
})
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="nz-palette-backdrop" @click.self="close">
      <div class="nz-palette" role="dialog" aria-modal="true" aria-label="Command Palette">
        <div class="nz-palette__head">
          <i class="fas fa-magnifying-glass nz-palette__icon"></i>
          <input
            ref="inputRef"
            v-model="query"
            type="text"
            class="nz-palette__input"
            :placeholder="t.palette.placeholder"
          />
          <kbd class="nz-palette__kbd">ESC</kbd>
        </div>

        <div class="nz-palette__body">
          <template v-if="filteredItems.length > 0">
            <button
              v-for="(item, idx) in filteredItems"
              :key="item.id"
              type="button"
              class="nz-palette__item"
              :class="{ 'is-active': idx === activeIdx }"
              @mouseenter="activeIdx = idx"
              @click="item.action()"
            >
              <div class="nz-palette__item-main">
                <span class="nz-palette__group">{{ item.group }}</span>
                <span class="nz-palette__title">{{ item.title }}</span>
                <span class="nz-palette__sub">{{ item.subtitle }}</span>
              </div>
              <span v-if="item.badge" class="nz-badge nz-badge--bronze">{{ item.badge }}</span>
            </button>
          </template>
          <div v-else class="nz-palette__empty">
            {{ t.palette.empty }}
          </div>
        </div>

        <div class="nz-palette__foot">
          <span>{{ t.palette.hint }}</span>
          <span class="seal-stamp seal-stamp--mini">{{ t.palette.seal }}</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.nz-palette-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  background-color: rgba(9, 8, 10, 0.72);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 10vh 1rem 1.5rem;
}

.nz-palette {
  width: 100%;
  max-width: 640px;
  border-radius: var(--radius-lg);
  border: 1px solid color-mix(in srgb, var(--bronze) 35%, var(--border));
  background-color: var(--popover);
  color: var(--popover-foreground);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
  overflow: hidden;
}

.nz-palette__head {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.9rem 1.1rem;
  border-bottom: 1px solid var(--border);
}

.nz-palette__icon {
  color: var(--bronze);
  font-size: 0.9rem;
}

.nz-palette__input {
  flex: 1;
  border: 0;
  background: transparent;
  color: var(--foreground);
  font-size: 0.95rem;
  outline: none;
}

.nz-palette__input::placeholder {
  color: var(--muted-foreground);
}

.nz-palette__kbd {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  padding: 0.2rem 0.45rem;
  border-radius: 3px;
  border: 1px solid var(--border);
  color: var(--muted-foreground);
}

.nz-palette__body {
  max-height: 54vh;
  overflow-y: auto;
  padding: 0.4rem;
}

.nz-palette__item {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.7rem 0.85rem;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.nz-palette__item.is-active {
  background-color: color-mix(in srgb, var(--accent) 85%, transparent);
  border-color: color-mix(in srgb, var(--bronze) 40%, transparent);
}

.nz-palette__item-main {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
}

.nz-palette__group {
  font-family: var(--font-mono);
  font-size: 0.64rem;
  letter-spacing: 0.14em;
  color: var(--bronze);
}

.nz-palette__title {
  font-family: var(--font-serif);
  font-size: 0.94rem;
  font-weight: 700;
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nz-palette__sub {
  font-size: 0.78rem;
  color: var(--muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nz-palette__empty {
  padding: 2.25rem 1rem;
  text-align: center;
  color: var(--muted-foreground);
  font-size: 0.88rem;
}

.nz-palette__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.6rem 1.1rem;
  border-top: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--muted-foreground);
}
</style>
