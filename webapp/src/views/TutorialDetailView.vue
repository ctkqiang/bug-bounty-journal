<script setup lang="ts">
import { ref, computed, onMounted, onUpdated, onUnmounted, nextTick, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTutorials } from '@/viewmodels/useTutorials'
import { useLocale } from '@/composables/useLocale'
import { tutorialEnOverlays } from '@/i18n/content'
import Prism from 'prismjs'
import 'prismjs/themes/prism-tomorrow.css'
import 'prismjs/components/prism-bash'
import 'prismjs/components/prism-go'
import 'prismjs/components/prism-sql'
import 'prismjs/components/prism-python'
import 'prismjs/components/prism-json'
import 'prismjs/components/prism-yaml'
import 'prismjs/components/prism-markdown'
import 'prismjs/components/prism-cpp'
import 'prismjs/components/prism-dart'
import 'prismjs/components/prism-nginx'
import 'prismjs/components/prism-properties'
import 'prismjs/components/prism-javascript'
import 'prismjs/components/prism-typescript'
import 'prismjs/components/prism-css'
import 'prismjs/components/prism-markup'
import 'prismjs/components/prism-markup-templating'
import 'prismjs/components/prism-java'
import 'prismjs/components/prism-c'
import 'prismjs/components/prism-ruby'
import 'prismjs/components/prism-php'
import '@/styles/tutorial-detail.css'

const route = useRoute()
const router = useRouter()
const { getTutorialById } = useTutorials()
const { isEn, t } = useLocale()

const tutorial = computed(() => getTutorialById(route.params.id as string))
const en = computed(() =>
  isEn.value && tutorial.value ? tutorialEnOverlays[tutorial.value.id] : undefined
)
const activeChapterIndex = ref(0)
const assetBase = import.meta.env.BASE_URL

const resolveAssetUrl = (src: string): string => {
  if (src.startsWith('http') || src.startsWith('data:')) return src
  return `${assetBase}${src.replace(/^\/+/, '')}`
}

const progressPercent = computed(() => {
  if (!tutorial.value || tutorial.value.chapters.length === 0) return 0
  return Math.round(((activeChapterIndex.value + 1) / tutorial.value.chapters.length) * 100)
})

const highlightAll = () => {
  nextTick(() => Prism.highlightAll())
}

const scrollToChapter = (index: number) => {
  activeChapterIndex.value = index
  const el = document.getElementById(`chapter-${index}`)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const handleScroll = () => {
  if (!tutorial.value) return
  for (let i = tutorial.value.chapters.length - 1; i >= 0; i--) {
    const el = document.getElementById(`chapter-${i}`)
    if (el && el.getBoundingClientRect().top <= 160) {
      activeChapterIndex.value = i
      break
    }
  }
}

async function copyCode(code: string, e: MouseEvent) {
  const btn = e.currentTarget as HTMLButtonElement
  try {
    await navigator.clipboard.writeText(code)
    btn.textContent = t.value.caseDetail.copied
    btn.classList.add('is-copied')
  } catch {
    btn.textContent = t.value.caseDetail.copyFail
  }
  setTimeout(() => {
    btn.textContent = t.value.caseDetail.copy
    btn.classList.remove('is-copied')
  }, 1800)
}

onMounted(() => {
  highlightAll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUpdated(highlightAll)

watch(
  () => route.params.id,
  () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    activeChapterIndex.value = 0
    highlightAll()
  }
)

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div v-if="tutorial" class="nz-td-page">
    <section class="nz-page-hero">
      <div class="nz-container">
        <div class="nz-td-crumb">
          <button type="button" class="nz-btn nz-btn--outline nz-btn--sm" @click="router.push('/tutorials')">
            <i class="fas fa-arrow-left"></i>
            <span>{{ t.tutorials.back }}</span>
          </button>
          <span class="nz-badge nz-badge--bronze">{{ en?.category ?? tutorial.category }}</span>
          <span class="nz-badge nz-badge--pearl">{{ t.tutorials.levels[tutorial.level] }}</span>
        </div>

        <h1 class="nz-h1" style="font-size: clamp(2rem, 4.2vw, 3.1rem); margin-bottom: 0.9rem">
          {{ en?.title ?? tutorial.title }}
        </h1>
        <p class="nz-lead" style="max-width: 50rem">{{ en?.excerpt ?? tutorial.excerpt }}</p>

        <div class="nz-td-meta">
          <span>{{ t.tutorials.authorPrefix }}<strong>{{ t.brand.author }}</strong></span>
          <span>·</span>
          <span>{{ tutorial.date }}</span>
          <span>·</span>
          <span>{{ t.tutorials.estPrefix }} {{ en?.duration ?? tutorial.duration }}</span>
          <span>·</span>
          <span>{{ tutorial.chapters.length }} {{ t.tutorials.chaptersUnit }}</span>
        </div>

        <div class="nz-td-progress">
          <div class="nz-td-progress__track">
            <div class="nz-td-progress__fill" :style="{ width: `${progressPercent}%` }"></div>
          </div>
          <span class="nz-td-progress__pct">{{ t.tutorials.progressLabel }} {{ progressPercent }}%</span>
        </div>
      </div>
    </section>

    <section class="nz-band nz-band--compact">
      <div class="nz-container nz-td-layout">
        <aside class="nz-td-aside">
          <div class="nz-card nz-td-toc">
            <div class="nz-td-toc__head">
              <span class="nz-eyebrow" style="margin: 0">{{ t.tutorials.tocTitle }}</span>
              <span class="seal-stamp seal-stamp--mini">{{ t.tutorials.tocSeal }}</span>
            </div>
            <nav class="nz-td-toc__nav">
              <button
                v-for="(chapter, idx) in tutorial.chapters"
                :key="idx"
                type="button"
                class="nz-td-toc__item"
                :class="{ 'is-active': activeChapterIndex === idx }"
                @click="scrollToChapter(idx)"
              >
                <span class="nz-td-toc__idx">{{ String(idx + 1).padStart(2, '0') }}</span>
                <span>{{ chapter.title }}</span>
              </button>
            </nav>
          </div>

          <div v-if="tutorial.attachments?.length" class="nz-card nz-td-toc">
            <div class="nz-td-toc__head">
              <span class="nz-eyebrow" style="margin: 0">{{ t.tutorials.downloadTitle }}</span>
            </div>
            <div class="nz-td-links">
              <a
                v-for="att in tutorial.attachments"
                :key="att.url"
                :href="resolveAssetUrl(att.url)"
                target="_blank"
                rel="noopener noreferrer"
                download
                class="nz-td-dl"
              >
                <i class="fas fa-file-pdf"></i>
                <div>
                  <div class="nz-td-dl__name">{{ att.label }}</div>
                  <div v-if="att.description" class="nz-td-dl__desc">{{ att.description }}</div>
                </div>
                <i class="fas fa-download"></i>
              </a>
            </div>
          </div>

          <div v-if="tutorial.resources?.length" class="nz-card nz-td-toc">
            <div class="nz-td-toc__head">
              <span class="nz-eyebrow" style="margin: 0">{{ t.tutorials.resourcesTitle }}</span>
            </div>
            <div class="nz-td-links">
              <a
                v-for="res in tutorial.resources"
                :key="res.url"
                :href="res.url"
                target="_blank"
                rel="noopener noreferrer"
                class="nz-td-res"
              >
                <span>{{ res.label }}</span>
                <i class="fas fa-arrow-up-right-from-square"></i>
              </a>
            </div>
          </div>
        </aside>

        <div class="nz-td-main">
          <div class="nz-card nz-td-intro">
            <div class="nz-eyebrow" style="margin-bottom: 0.5rem">{{ t.tutorials.overviewEyebrow }}</div>
            <p class="nz-td-p">{{ en?.content ?? tutorial.content }}</p>
          </div>

          <article
            v-for="(chapter, cIdx) in tutorial.chapters"
            :key="cIdx"
            :id="`chapter-${cIdx}`"
            class="nz-card nz-td-chapter"
          >
            <div class="nz-td-chapter__head">
              <span class="nz-td-chapter__num">{{ String(cIdx + 1).padStart(2, '0') }}</span>
              <h2 class="nz-td-chapter__title">{{ chapter.title }}</h2>
            </div>

            <div
              v-for="(section, sIdx) in chapter.sections"
              :key="sIdx"
              class="nz-td-sec"
            >
              <h3 class="nz-td-sec__title">{{ section.heading }}</h3>

              <p
                v-for="(para, pIdx) in section.body.split('\n').filter((l) => l.trim())"
                :key="pIdx"
                class="nz-td-p"
              >
                {{ para }}
              </p>

              <div v-if="section.codeBlock" class="nz-code-block">
                <div class="nz-code-block__head">
                  <span class="nz-code-block__lang">{{ section.codeLang || 'text' }}</span>
                  <button
                    type="button"
                    class="nz-code-block__copy"
                    @click="(e) => copyCode(section.codeBlock!, e as MouseEvent)"
                  >
                    {{ t.caseDetail.copy }}
                  </button>
                </div>
                <pre><code :class="`language-${section.codeLang || 'text'}`">{{ section.codeBlock }}</code></pre>
              </div>

              <ul v-if="section.listItems?.length" class="nz-td-list">
                <li v-for="(item, lIdx) in section.listItems" :key="lIdx">{{ item }}</li>
              </ul>
            </div>
          </article>

          <div class="nz-card nz-td-end">
            <span class="seal-stamp seal-stamp--badge">{{ t.tutorials.endSeal }}</span>
            <p>{{ t.tutorials.endText }}</p>
            <div class="nz-td-end__actions">
              <RouterLink to="/tutorials" class="nz-btn nz-btn--outline nz-btn--sm">{{ t.tutorials.back }}</RouterLink>
              <RouterLink to="/compliance" class="nz-btn nz-btn--bronze nz-btn--sm">{{ t.tutorials.endLawBtn }}</RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>

  <div v-else class="nz-page-hero">
    <div class="nz-container">
      <div class="nz-empty">
        <div class="nz-empty__icon"><i class="fas fa-scroll"></i></div>
        <h2 class="nz-h2" style="margin-bottom: 0.75rem">{{ t.tutorials.notFoundTitle }}</h2>
        <p class="nz-lead" style="margin-bottom: 1.5rem">
          {{ t.tutorials.notFoundDescPrefix }} <code>{{ route.params.id }}</code> {{ t.tutorials.notFoundDescSuffix }}
        </p>
        <RouterLink to="/tutorials" class="nz-btn nz-btn--primary">{{ t.tutorials.back }}</RouterLink>
      </div>
    </div>
  </div>
</template>
