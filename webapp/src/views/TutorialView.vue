<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTutorials } from '@/viewmodels/useTutorials'
import { useLocale } from '@/composables/useLocale'
import { useAnimeReveal } from '@/composables/useAnimeReveal'
import { tutorialEnOverlays, localizeTag } from '@/i18n/content'
import RelicGlyph from '@/components/RelicGlyph.vue'
import type { TutorialLevel } from '@/models/Tutorial'
import '@/styles/tutorials.css'

const {
  searchQuery,
  categoryFilter,
  allCategories,
  filteredTutorials
} = useTutorials()
const { locale, isEn, t } = useLocale()

const levelFilter = ref<TutorialLevel | 'all'>('all')
const pageRef = ref<HTMLElement>()
useAnimeReveal(pageRef)

const levelOptions = computed<{ key: TutorialLevel | 'all'; label: string }[]>(() => [
  { key: 'all', label: t.value.tutorials.allLevels },
  { key: 'beginner', label: t.value.tutorials.levels.beginner },
  { key: 'intermediate', label: t.value.tutorials.levels.intermediate },
  { key: 'advanced', label: t.value.tutorials.levels.advanced },
  { key: 'expert', label: t.value.tutorials.levels.expert }
])

const visibleTutorials = computed(() => {
  return filteredTutorials.value.filter(
    (tut) => levelFilter.value === 'all' || tut.level === levelFilter.value
  )
})
</script>

<template>
  <div ref="pageRef" class="nz-tutorials-page">
    <section class="nz-page-hero">
      <div class="nz-container nz-page-hero__inner">
        <div>
          <div class="nz-eyebrow">
            <span>{{ t.tutorials.eyebrow }}</span>
            <span class="nz-eyebrow__rule"></span>
          </div>
          <h1 class="nz-h1" style="font-size: clamp(2.1rem, 4.5vw, 3.35rem)">{{ t.tutorials.title }}</h1>
          <p class="nz-lead">{{ t.tutorials.lead }}</p>
        </div>
        <span class="seal-stamp seal-stamp--badge">{{ t.tutorials.seal }}</span>
      </div>
    </section>

    <section class="nz-band nz-band--compact">
      <div class="nz-container">
        <div class="nz-tut-controls" data-reveal>
          <div class="nz-search-field" style="max-width: 24rem">
            <i class="fas fa-magnifying-glass nz-search-field__icon"></i>
            <input
              v-model="searchQuery"
              type="text"
              class="nz-search-field__input"
              :placeholder="t.tutorials.searchPlaceholder"
            />
          </div>

          <div class="nz-tut-pills">
            <button
              type="button"
              class="nz-pill"
              :class="{ 'is-active': categoryFilter === 'all' }"
              @click="categoryFilter = 'all'"
            >
              {{ t.tutorials.allCategories }}
            </button>
            <button
              v-for="cat in allCategories"
              :key="cat"
              type="button"
              class="nz-pill"
              :class="{ 'is-active': categoryFilter === cat }"
              @click="categoryFilter = cat"
            >
              {{ localizeTag(cat, locale) }}
            </button>
            <span class="nz-tut-sep"></span>
            <button
              v-for="opt in levelOptions"
              :key="opt.key"
              type="button"
              class="nz-pill"
              :class="{ 'is-active': levelFilter === opt.key }"
              @click="levelFilter = opt.key"
            >
              {{ opt.label }}
            </button>
          </div>
        </div>

        <div v-if="visibleTutorials.length > 0" class="nz-tut-grid">
          <RouterLink
            v-for="(tutorial, idx) in visibleTutorials"
            :key="tutorial.id"
            :to="`/tutorials/${tutorial.id}`"
            class="nz-card nz-card--interactive nz-tut-card"
            data-reveal
          >
            <div class="nz-tut-card__inner">
              <div class="nz-tut-card__head">
                <RelicGlyph :kind="idx % 2 === 0 ? 'sash' : 'lotus'" :size="38" />
                <div class="nz-tut-card__badges">
                  <span class="nz-badge nz-badge--bronze">{{ isEn ? (tutorialEnOverlays[tutorial.id]?.category ?? tutorial.category) : tutorial.category }}</span>
                  <span class="nz-badge nz-badge--pearl">{{ t.tutorials.levels[tutorial.level] }}</span>
                </div>
              </div>

              <h2 class="nz-tut-card__title">{{ isEn ? (tutorialEnOverlays[tutorial.id]?.title ?? tutorial.title) : tutorial.title }}</h2>
              <p class="nz-tut-card__excerpt">{{ isEn ? (tutorialEnOverlays[tutorial.id]?.excerpt ?? tutorial.excerpt) : tutorial.excerpt }}</p>

              <div class="nz-tut-card__tags">
                <span
                  v-for="tag in (isEn ? (tutorialEnOverlays[tutorial.id]?.tags ?? tutorial.tags) : tutorial.tags)"
                  :key="tag"
                  class="nz-badge nz-badge--muted"
                >
                  {{ tag }}
                </span>
              </div>

              <div class="nz-tut-card__foot">
                <div class="nz-tut-card__meta">
                  <span>{{ isEn ? (tutorialEnOverlays[tutorial.id]?.duration ?? tutorial.duration) : tutorial.duration }}</span>
                  <span>· {{ tutorial.chapters.length }} {{ t.tutorials.chaptersUnit }}</span>
                  <span v-if="tutorial.attachments?.length" class="nz-tut-card__pdf">
                    · <i class="fas fa-file-pdf"></i> {{ t.tutorials.withPdf }}
                  </span>
                </div>
                <span class="nz-tut-card__cta">
                  {{ t.tutorials.cta }} <i class="fas fa-arrow-right"></i>
                </span>
              </div>
            </div>
          </RouterLink>
        </div>

        <div v-else class="nz-empty">
          <div class="nz-empty__icon"><i class="fas fa-scroll"></i></div>
          <p>{{ t.tutorials.empty }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
