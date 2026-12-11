<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { animate, createTimeline, stagger, svg } from 'animejs'
import { useCases } from '@/viewmodels/useCases'
import { useSkills } from '@/viewmodels/useSkills'
import { useTutorials } from '@/viewmodels/useTutorials'
import { useProjects } from '@/viewmodels/useProjects'
import { useBlog } from '@/viewmodels/useBlog'
import { usePolarity } from '@/composables/usePolarity'
import { useLocale } from '@/composables/useLocale'
import { useAnimeReveal } from '@/composables/useAnimeReveal'
import { formatFaIcon } from '@/utils/icons'
import {
  skillCategoryEnTitles,
  skillNameEnMap,
  tutorialEnOverlays,
  blogEnOverlays,
  localizeTag
} from '@/i18n/content'
import CaseCard from '@/components/CaseCard.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import RelicGlyph, { type RelicKind } from '@/components/RelicGlyph.vue'
import type { Severity } from '@/models/Case'
import '@/styles/home.css'

const { stats, searchQuery, severityFilter, filteredCases } = useCases()
const { skillCategories, activeCategoryId, activeCategory, setActiveCategory } = useSkills()
const { allTutorials } = useTutorials()
const { stats: projectStats, displayedProjects } = useProjects()
const { allPosts } = useBlog()
const { polarity } = usePolarity()
const { locale, isEn, t } = useLocale()

const pageRef = ref<HTMLElement>()
const ringGroupRef = ref<SVGGElement | null>(null)
const burstGroupRef = ref<SVGGElement | null>(null)
const assetBase = import.meta.env.BASE_URL

useAnimeReveal(pageRef)

const heroTitleWords = computed(() =>
  t.value.home.heroTitle.split(' ').map((word) => Array.from(word))
)

const telemetryItems = computed(() => [
  {
    label: t.value.home.telemetry.casesLabel,
    value: String(stats.value.total).padStart(2, '0'),
    sub: t.value.home.telemetry.casesSub
  },
  {
    label: t.value.home.telemetry.highLabel,
    value: String(stats.value.critical + stats.value.high).padStart(2, '0'),
    sub: t.value.home.telemetry.highSub
  },
  {
    label: t.value.home.telemetry.reposLabel,
    value: `${projectStats.value.originalRepos}+`,
    sub: `${projectStats.value.totalRepos} ${t.value.home.telemetry.reposSubSuffix}`
  },
  {
    label: t.value.home.telemetry.starsLabel,
    value: `${projectStats.value.totalStars}+`,
    sub: t.value.home.telemetry.starsSub
  }
])

const severityOptions = computed<{ value: Severity | 'all'; label: string }[]>(() => [
  { value: 'all', label: t.value.home.archive.sevAll },
  { value: 'critical', label: t.value.home.archive.sevCritical },
  { value: 'high', label: t.value.home.archive.sevHigh },
  { value: 'medium', label: t.value.home.archive.sevMedium },
  { value: 'low', label: t.value.home.archive.sevLow }
])

const spotlightCase = computed(() => {
  if (searchQuery.value || severityFilter.value !== 'all') return null
  return filteredCases.value[0] ?? null
})

const gridCases = computed(() => {
  if (spotlightCase.value) return filteredCases.value.slice(1)
  return filteredCases.value
})

const topProjects = computed(() => displayedProjects.value.slice(0, 6))
const latestPosts = computed(() => allPosts.value.slice(0, 3))

const serviceGlyphs: RelicKind[] = ['spear', 'qiankun', 'cauldron', 'wheels']

const scrollToSection = (selector: string) => {
  const el = document.querySelector(selector)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

let ambientAnims: Array<{ pause?: () => void }> = []

function triggerLotusBurst() {
  if (!burstGroupRef.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rays = burstGroupRef.value.querySelectorAll('.hero-burst-ray')
  if (rays.length === 0) return
  try {
    animate(svg.createDrawable(rays), {
      draw: ['0 0', '0 1', '1 1'],
      opacity: [0, 0.85, 0],
      duration: 900,
      delay: stagger(35),
      ease: 'out(3)'
    })
  } catch {
    // ignore svg draw fallback
  }
}

onMounted(() => {
  nextTick(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    try {
      const tl = createTimeline({ defaults: { ease: 'out(4)' } })
      const ringEls = document.querySelectorAll('.hero-ring-draw')
      const sashEls = document.querySelectorAll('.hero-sash-draw')
      const charEls = document.querySelectorAll('.hero-title-char')
      const metaEls = document.querySelectorAll('.hero-stagger')

      if (ringEls.length > 0) {
        tl.add(svg.createDrawable(ringEls), {
          draw: ['0 0', '0 1'],
          duration: 1400,
          delay: stagger(140)
        }, 0)
      }
      if (sashEls.length > 0) {
        tl.add(svg.createDrawable(sashEls), {
          draw: ['0 0', '0 1'],
          duration: 1550,
          ease: 'inOut(3)'
        }, 120)
      }
      if (charEls.length > 0) {
        tl.add(charEls, {
          translateY: [28, 0],
          opacity: [0, 1],
          duration: 760,
          delay: stagger(40)
        }, 140)
      }
      if (metaEls.length > 0) {
        tl.add(metaEls, {
          translateY: [16, 0],
          opacity: [0, 1],
          duration: 640,
          delay: stagger(80)
        }, 280)
      }

      if (ringGroupRef.value) {
        ambientAnims.push(
          animate(ringGroupRef.value, {
            rotate: [0, 360],
            duration: 64000,
            loop: true,
            ease: 'linear'
          })
        )
      }

      const sashTrack = document.querySelector('#hero-sash-track')
      const sashOrb = document.querySelector('.hero-sash-orb')
      if (sashTrack && sashOrb) {
        ambientAnims.push(
          animate(sashOrb, {
            ...svg.createMotionPath('#hero-sash-track'),
            duration: 9500,
            loop: true,
            ease: 'inOut(2)'
          })
        )
      }
    } catch {
      document.querySelectorAll<HTMLElement>('.hero-title-char, .hero-stagger').forEach((el) => {
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
    }
  })
})

onUnmounted(() => {
  ambientAnims.forEach((a) => a.pause?.())
  ambientAnims = []
})
</script>

<template>
  <div ref="pageRef" class="nz-home">
    <!-- HERO -->
    <section class="nz-hero" @click="triggerLotusBurst">
      <div class="nz-hero__backdrop" aria-hidden="true">
        <img
          :src="`${assetBase}images/hero-ink.jpg`"
          alt=""
          class="nz-hero__art"
          :class="polarity === 'demon' ? 'is-demon' : 'is-pearl'"
        />
        <div
          class="nz-hero__vignette-h"
          :class="polarity === 'demon' ? 'is-demon' : 'is-pearl'"
        ></div>
        <div
          class="nz-hero__vignette-b"
          :class="polarity === 'demon' ? 'is-demon' : 'is-pearl'"
        ></div>

        <svg
          viewBox="0 0 1440 820"
          fill="none"
          class="nz-hero__svg"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sash-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="var(--cinnabar)" stop-opacity="0" />
              <stop offset="35%" stop-color="var(--cinnabar)" stop-opacity="0.78" />
              <stop offset="72%" stop-color="var(--bronze)" stop-opacity="0.85" />
              <stop offset="100%" stop-color="var(--cinnabar)" stop-opacity="0.1" />
            </linearGradient>
          </defs>

          <g ref="ringGroupRef" style="transform-origin: 1085px 380px">
            <circle cx="1085" cy="380" r="210" stroke="var(--bronze)" stroke-opacity="0.22" stroke-width="1" class="hero-ring-draw" />
            <circle cx="1085" cy="380" r="242" stroke="var(--cinnabar)" stroke-opacity="0.22" stroke-width="0.9" stroke-dasharray="6 10" class="hero-ring-draw" />
            <circle cx="1085" cy="380" r="168" stroke="var(--bronze)" stroke-opacity="0.16" stroke-width="0.8" class="hero-ring-draw" />
          </g>

          <g ref="burstGroupRef" opacity="0.7">
            <line
              v-for="n in 8"
              :key="n"
              x1="1085"
              y1="380"
              :x2="1085 + Math.cos((n * Math.PI) / 4) * 185"
              :y2="380 + Math.sin((n * Math.PI) / 4) * 185"
              stroke="var(--cinnabar)"
              stroke-width="1"
              opacity="0"
              class="hero-burst-ray"
            />
          </g>

          <path
            id="hero-sash-track"
            d="M-60 660 C 260 540, 480 690, 790 520 C 1020 390, 1180 210, 1500 260"
            stroke="url(#sash-stroke)"
            stroke-width="1.6"
            class="hero-sash-draw"
          />
          <path
            d="M-40 690 C 280 580, 510 715, 825 545 C 1055 415, 1210 245, 1510 295"
            stroke="var(--bronze)"
            stroke-opacity="0.26"
            stroke-width="0.8"
            class="hero-sash-draw"
          />

          <circle cx="0" cy="0" r="3.6" fill="var(--bronze)" class="hero-sash-orb" opacity="0.9" />
        </svg>
      </div>

      <div class="nz-container nz-hero__grid">
        <div class="nz-hero__col">
          <div class="nz-hero__credentials hero-stagger">
            <span class="seal-stamp seal-stamp--badge">{{ t.home.sealDossier }}</span>
            <span class="nz-badge nz-badge--bronze">{{ t.home.credCnvd }}</span>
            <span class="nz-badge nz-badge--pearl">{{ t.home.credEthical }}</span>
          </div>

          <p class="nz-calligraphy nz-hero__motto hero-stagger">{{ t.brand.motto }}</p>

          <h1 class="nz-h1 nz-hero__title">
            <span
              v-for="(word, wi) in heroTitleWords"
              :key="`${locale}-w-${wi}`"
              class="hero-title-word"
            >
              <span
                v-for="(ch, ci) in word"
                :key="`${locale}-${wi}-${ci}`"
                class="hero-title-char"
              >{{ ch }}</span>
            </span>
          </h1>

          <p class="nz-hero__mono hero-stagger">{{ t.home.heroMono }}</p>

          <p class="nz-hero__summary hero-stagger">{{ t.home.heroSummary }}</p>

          <div class="nz-hero__ctas hero-stagger" @click.stop>
            <button
              type="button"
              class="nz-btn nz-btn--primary"
              @click="scrollToSection('#archive')"
            >
              <span>{{ t.home.ctaArchive }}</span>
              <i class="fas fa-arrow-down"></i>
            </button>
            <RouterLink to="/projects" class="nz-btn nz-btn--bronze">
              <i class="fab fa-github"></i>
              <span>{{ t.home.ctaProjects }}</span>
            </RouterLink>
            <RouterLink to="/compliance" class="nz-btn nz-btn--outline">
              <i class="fas fa-scale-balanced"></i>
              <span>{{ t.home.ctaCompliance }}</span>
            </RouterLink>
          </div>

          <div class="nz-hero__telemetry hero-stagger">
            <div v-for="item in telemetryItems" :key="item.label" class="nz-hero__metric">
              <div class="nz-hero__metric-val">{{ item.value }}</div>
              <div class="nz-hero__metric-label">{{ item.label }}</div>
              <div class="nz-hero__metric-sub">{{ item.sub }}</div>
            </div>
          </div>
        </div>
      </div>

      <aside class="nz-hero__marginalia" aria-hidden="true">
        <span class="nz-hero__marg-line"></span>
        <span class="vertical-rl nz-hero__marg-text">{{ t.brand.marginalia }}</span>
        <span class="seal-stamp seal-stamp--mini">吒</span>
        <span class="nz-hero__marg-line"></span>
      </aside>
    </section>

    <!-- 01 / VULNERABILITY ARCHIVE -->
    <section id="archive" class="nz-band nz-band--muted">
      <div class="nz-container">
        <div class="nz-section-head" data-reveal>
          <div class="nz-section-head__text">
            <div class="nz-eyebrow">
              <span>{{ t.home.archive.eyebrow }}</span>
              <span class="nz-eyebrow__rule"></span>
            </div>
            <h2 class="nz-h2">{{ t.home.archive.title }}</h2>
            <p class="nz-lead">{{ t.home.archive.lead }}</p>
          </div>
          <div class="nz-section-head__aside">
            <span class="nz-badge nz-badge--bronze">{{ filteredCases.length }} / {{ stats.total }} {{ t.home.archive.countUnit }}</span>
            <span class="seal-stamp seal-stamp--badge">{{ t.home.archive.seal }}</span>
          </div>
        </div>

        <div class="nz-archive-controls" data-reveal>
          <div class="nz-search-field nz-archive-controls__search">
            <i class="fas fa-magnifying-glass nz-search-field__icon"></i>
            <input
              v-model="searchQuery"
              type="text"
              class="nz-search-field__input"
              :placeholder="t.home.archive.searchPlaceholder"
            />
          </div>

          <div class="nz-archive-controls__pills" role="group">
            <button
              v-for="opt in severityOptions"
              :key="opt.value"
              type="button"
              class="nz-pill"
              :class="{ 'is-active': severityFilter === opt.value }"
              @click="severityFilter = opt.value"
            >
              {{ opt.label }}
            </button>
          </div>
        </div>

        <div v-if="spotlightCase" class="nz-archive-crown" data-reveal>
          <CaseCard :case-data="spotlightCase" :featured="true" />
        </div>

        <div v-if="gridCases.length > 0" class="nz-cases-grid">
          <div
            v-for="item in gridCases"
            :key="item.id"
            class="nz-cases-grid__item"
            data-reveal
          >
            <CaseCard :case-data="item" />
          </div>
        </div>

        <div v-else-if="!spotlightCase" class="nz-empty">
          <div class="nz-empty__icon"><i class="fas fa-folder-open"></i></div>
          <p>{{ t.home.archive.empty }}</p>
        </div>
      </div>
    </section>

    <!-- 02 / ARSENAL MATRIX -->
    <section class="nz-band">
      <div class="nz-container">
        <div class="nz-section-head" data-reveal>
          <div class="nz-section-head__text">
            <div class="nz-eyebrow">
              <span>{{ t.home.skills.eyebrow }}</span>
              <span class="nz-eyebrow__rule"></span>
            </div>
            <h2 class="nz-h2">{{ t.home.skills.title }}</h2>
            <p class="nz-lead">{{ t.home.skills.lead }}</p>
          </div>
          <div class="nz-section-head__aside">
            <span class="seal-stamp seal-stamp--badge">{{ t.home.skills.seal }}</span>
          </div>
        </div>

        <div class="nz-skills-tabs" data-reveal>
          <button
            v-for="cat in skillCategories"
            :key="cat.id"
            type="button"
            class="nz-pill"
            :class="{ 'is-active': activeCategoryId === cat.id }"
            @click="setActiveCategory(cat.id)"
          >
            <i :class="formatFaIcon(cat.icon)"></i>
            <span>{{ isEn ? (skillCategoryEnTitles[cat.id] ?? cat.title) : cat.title }}</span>
          </button>
        </div>

        <div class="nz-skills-grid" data-reveal>
          <div
            v-for="skill in activeCategory?.skills ?? []"
            :key="skill.name"
            class="nz-card nz-skill-card"
          >
            <div class="nz-skill-card__top">
              <span class="nz-skill-card__name">
                <i :class="formatFaIcon(skill.icon)"></i>
                <span>{{ isEn ? (skillNameEnMap[skill.name] ?? skill.name) : skill.name }}</span>
              </span>
              <span class="nz-skill-card__pct">{{ skill.level }}%</span>
            </div>
            <div class="nz-skill-card__track">
              <div class="nz-skill-card__fill" :style="{ width: `${skill.level}%` }"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 03 / FIELD MANUALS -->
    <section class="nz-band nz-band--muted">
      <div class="nz-container">
        <div class="nz-section-head" data-reveal>
          <div class="nz-section-head__text">
            <div class="nz-eyebrow">
              <span>{{ t.home.manuals.eyebrow }}</span>
              <span class="nz-eyebrow__rule"></span>
            </div>
            <h2 class="nz-h2">{{ t.home.manuals.title }}</h2>
            <p class="nz-lead">{{ t.home.manuals.lead }}</p>
          </div>
          <div class="nz-section-head__aside">
            <RouterLink to="/tutorials" class="nz-btn nz-btn--outline nz-btn--sm">
              <span>{{ t.home.manuals.allBtn }}</span>
              <i class="fas fa-arrow-right"></i>
            </RouterLink>
          </div>
        </div>

        <div class="nz-manuals-grid">
          <RouterLink
            v-for="(tut, idx) in allTutorials.slice(0, 2)"
            :key="tut.id"
            :to="`/tutorials/${tut.id}`"
            class="nz-card nz-card--interactive nz-manual-card"
            data-reveal
          >
            <div class="nz-manual-card__inner">
              <div class="nz-manual-card__top">
                <RelicGlyph :kind="idx === 0 ? 'sash' : 'lotus'" :size="36" />
                <div class="nz-manual-card__badges">
                  <span class="nz-badge nz-badge--bronze">{{ isEn ? (tutorialEnOverlays[tut.id]?.category ?? tut.category) : tut.category }}</span>
                  <span class="nz-badge nz-badge--pearl">{{ t.tutorials.levels[tut.level] }}</span>
                </div>
              </div>
              <h3 class="nz-manual-card__title">{{ isEn ? (tutorialEnOverlays[tut.id]?.title ?? tut.title) : tut.title }}</h3>
              <p class="nz-manual-card__excerpt">{{ isEn ? (tutorialEnOverlays[tut.id]?.excerpt ?? tut.excerpt) : tut.excerpt }}</p>
              <div class="nz-manual-card__foot">
                <span class="nz-manual-card__meta">
                  {{ isEn ? (tutorialEnOverlays[tut.id]?.duration ?? tut.duration) : tut.duration }} · {{ tut.chapters.length }} {{ t.home.manuals.chaptersUnit }}
                  <template v-if="tut.attachments?.length"> · {{ t.home.manuals.withPdf }}</template>
                </span>
                <span class="nz-manual-card__cta">
                  {{ t.home.manuals.cta }} <i class="fas fa-arrow-right"></i>
                </span>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 04 / OPEN-SOURCE RELICS -->
    <section class="nz-band">
      <div class="nz-container">
        <div class="nz-section-head" data-reveal>
          <div class="nz-section-head__text">
            <div class="nz-eyebrow">
              <span>{{ t.home.projects.eyebrow }}</span>
              <span class="nz-eyebrow__rule"></span>
            </div>
            <h2 class="nz-h2">{{ t.home.projects.title }}</h2>
            <p class="nz-lead">{{ t.home.projects.lead }}</p>
          </div>
          <div class="nz-section-head__aside">
            <RouterLink to="/projects" class="nz-btn nz-btn--bronze nz-btn--sm">
              <span>{{ t.home.projects.allPrefix }} {{ projectStats.totalRepos }} {{ t.home.projects.allSuffix }}</span>
              <i class="fas fa-arrow-right"></i>
            </RouterLink>
          </div>
        </div>

        <div class="nz-projects-grid">
          <div v-for="proj in topProjects" :key="proj.id" data-reveal>
            <ProjectCard :project="proj" />
          </div>
        </div>
      </div>
    </section>

    <!-- 05 / RESEARCH NOTES -->
    <section class="nz-band nz-band--muted">
      <div class="nz-container">
        <div class="nz-section-head" data-reveal>
          <div class="nz-section-head__text">
            <div class="nz-eyebrow">
              <span>{{ t.home.notes.eyebrow }}</span>
              <span class="nz-eyebrow__rule"></span>
            </div>
            <h2 class="nz-h2">{{ t.home.notes.title }}</h2>
            <p class="nz-lead">{{ t.home.notes.lead }}</p>
          </div>
          <div class="nz-section-head__aside">
            <RouterLink to="/blog" class="nz-btn nz-btn--outline nz-btn--sm">
              <span>{{ t.home.notes.allPrefix }} {{ allPosts.length }} {{ t.home.notes.allSuffix }}</span>
              <i class="fas fa-arrow-right"></i>
            </RouterLink>
          </div>
        </div>

        <div class="nz-notes-grid">
          <RouterLink
            v-for="post in latestPosts"
            :key="post.id"
            :to="`/blog/${post.id}`"
            class="nz-card nz-card--interactive nz-note-card"
            data-reveal
          >
            <div class="nz-note-card__inner">
              <div class="nz-note-card__meta">
                <span>{{ post.date }}</span>
                <span>{{ post.readTime }}</span>
              </div>
              <h3 class="nz-note-card__title">{{ isEn ? (blogEnOverlays[post.id]?.title ?? post.title) : post.title }}</h3>
              <p class="nz-note-card__excerpt">{{ isEn ? (blogEnOverlays[post.id]?.excerpt ?? post.excerpt) : post.excerpt }}</p>
              <div class="nz-note-card__tags">
                <span v-for="tag in post.tags.slice(0, 3)" :key="tag" class="nz-badge nz-badge--muted">
                  {{ localizeTag(tag, locale) }}
                </span>
              </div>
              <div class="nz-note-card__foot">
                <span>{{ t.brand.author }}</span>
                <span class="nz-note-card__read">{{ t.home.notes.readMore }} <i class="fas fa-arrow-right"></i></span>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 06 / ENGAGEMENT -->
    <section class="nz-band">
      <div class="nz-container">
        <div class="nz-card nz-card--crown nz-engage" data-reveal>
          <div class="nz-engage__inner">
            <div class="nz-engage__intro">
              <div class="nz-eyebrow">
                <span>{{ t.home.engage.eyebrow }}</span>
                <span class="nz-eyebrow__rule"></span>
              </div>
              <h2 class="nz-h2">{{ t.home.engage.title }}</h2>
              <p class="nz-lead">{{ t.home.engage.lead }}</p>

              <div class="nz-engage__contacts">
                <a href="mailto:johnmelodymel@qq.com" class="nz-engage__contact">
                  <span class="nz-engage__contact-k">EMAIL</span>
                  <span class="nz-engage__contact-v">johnmelodymel@qq.com</span>
                </a>
                <div class="nz-engage__contact">
                  <span class="nz-engage__contact-k">WECHAT</span>
                  <span class="nz-engage__contact-v">ctkqiang</span>
                </div>
              </div>

              <div class="nz-engage__actions">
                <a href="mailto:johnmelodymel@qq.com" class="nz-btn nz-btn--primary">
                  <i class="fas fa-paper-plane"></i>
                  <span>{{ t.home.engage.ctaConsult }}</span>
                </a>
                <RouterLink to="/compliance" class="nz-btn nz-btn--bronze">
                  <i class="fas fa-scale-balanced"></i>
                  <span>{{ t.home.engage.ctaLaw }}</span>
                </RouterLink>
              </div>
            </div>

            <div class="nz-engage__services">
              <div
                v-for="(svc, idx) in t.home.engage.services"
                :key="svc.name"
                class="nz-engage__svc"
              >
                <RelicGlyph :kind="serviceGlyphs[idx] ?? 'qiankun'" :size="34" />
                <div>
                  <div class="nz-engage__svc-en">{{ svc.en }}</div>
                  <h3 class="nz-engage__svc-name">{{ svc.name }}</h3>
                  <p class="nz-engage__svc-desc">{{ svc.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
