<script setup lang="ts">
import { ref, computed } from 'vue'
import { useProjects } from '@/viewmodels/useProjects'
import { useLocale } from '@/composables/useLocale'
import { useAnimeReveal } from '@/composables/useAnimeReveal'
import ProjectCard from '@/components/ProjectCard.vue'
import '@/styles/projects.css'

const {
  stats,
  searchQuery,
  showForks,
  languageFilter,
  displayedProjects,
  availableLanguages
} = useProjects()
const { t } = useLocale()

const pageRef = ref<HTMLElement>()
useAnimeReveal(pageRef)

const statItems = computed(() => [
  { label: t.value.projects.statTotal, value: stats.value.totalRepos, sub: 'GitHub @ctkqiang' },
  { label: t.value.projects.statOriginal, value: stats.value.originalRepos, sub: t.value.projects.statOriginalSub },
  { label: t.value.projects.statForks, value: stats.value.forkedRepos, sub: t.value.projects.statForksSub },
  { label: t.value.projects.statStars, value: stats.value.totalStars, sub: t.value.projects.statStarsSub }
])
</script>

<template>
  <div ref="pageRef" class="nz-projects-page">
    <section class="nz-page-hero">
      <div class="nz-container nz-page-hero__inner">
        <div>
          <div class="nz-eyebrow">
            <span>{{ t.projects.eyebrow }}</span>
            <span class="nz-eyebrow__rule"></span>
          </div>
          <h1 class="nz-h1" style="font-size: clamp(2.1rem, 4.5vw, 3.35rem)">{{ t.projects.title }}</h1>
          <p class="nz-lead">{{ t.projects.lead }}</p>
        </div>
        <div class="nz-section-head__aside">
          <a
            href="https://github.com/ctkqiang"
            target="_blank"
            rel="noopener noreferrer"
            class="nz-btn nz-btn--bronze nz-btn--sm"
          >
            <i class="fab fa-github"></i>
            <span>{{ t.projects.visitGithub }}</span>
          </a>
          <span class="seal-stamp seal-stamp--badge">{{ t.projects.seal }}</span>
        </div>
      </div>
    </section>

    <section class="nz-band nz-band--compact">
      <div class="nz-container">
        <div class="nz-proj-stats" data-reveal>
          <div v-for="st in statItems" :key="st.label" class="nz-card nz-proj-stat">
            <div class="nz-proj-stat__val">{{ st.value }}</div>
            <div class="nz-proj-stat__label">{{ st.label }}</div>
            <div class="nz-proj-stat__sub">{{ st.sub }}</div>
          </div>
        </div>

        <div class="nz-proj-controls" data-reveal>
          <div class="nz-proj-controls__row">
            <div class="nz-search-field" style="max-width: 24rem">
              <i class="fas fa-magnifying-glass nz-search-field__icon"></i>
              <input
                v-model="searchQuery"
                type="text"
                class="nz-search-field__input"
                :placeholder="t.projects.searchPlaceholder"
              />
            </div>

            <label class="nz-fork-toggle">
              <input v-model="showForks" type="checkbox" />
              <span>{{ t.projects.showForksPrefix }}{{ stats.forkedRepos }}{{ t.projects.showForksSuffix }}</span>
            </label>
          </div>

          <div class="nz-proj-langs">
            <button
              type="button"
              class="nz-pill"
              :class="{ 'is-active': languageFilter === null }"
              @click="languageFilter = null"
            >
              {{ t.projects.allLanguages }}
            </button>
            <button
              v-for="lang in availableLanguages"
              :key="lang"
              type="button"
              class="nz-pill"
              :class="{ 'is-active': languageFilter === lang }"
              @click="languageFilter = lang"
            >
              {{ lang }}
            </button>
          </div>
        </div>

        <div v-if="displayedProjects.length > 0" class="nz-proj-grid">
          <div v-for="proj in displayedProjects" :key="proj.id" data-reveal>
            <ProjectCard :project="proj" />
          </div>
        </div>

        <div v-else class="nz-empty">
          <div class="nz-empty__icon"><i class="fas fa-box-open"></i></div>
          <p>{{ t.projects.empty }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
