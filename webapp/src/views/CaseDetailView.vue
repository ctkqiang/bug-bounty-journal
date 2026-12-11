<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, nextTick, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCases } from '@/viewmodels/useCases'
import { useLocale } from '@/composables/useLocale'
import { formatFaIcon } from '@/utils/icons'
import { caseEnOverlays, localizeTag } from '@/i18n/content'
import type { ReportContent } from '@/models/Case'
import Prism from 'prismjs'
import 'prismjs/themes/prism-tomorrow.css'
import 'prismjs/components/prism-bash'
import 'prismjs/components/prism-go'
import 'prismjs/components/prism-sql'
import 'prismjs/components/prism-python'
import 'prismjs/components/prism-json'
import 'prismjs/components/prism-yaml'
import 'prismjs/components/prism-markdown'
import 'prismjs/components/prism-c'
import 'prismjs/components/prism-cpp'
import 'prismjs/components/prism-dart'
import 'prismjs/components/prism-nginx'
import 'prismjs/components/prism-properties'
import '@/styles/case-detail.css'

const route = useRoute()
const router = useRouter()
const { allCases, getCaseById } = useCases()
const { locale, isEn, t } = useLocale()

const caseData = computed(() => getCaseById(route.params.id as string))
const enOverlay = computed(() =>
  isEn.value && caseData.value ? caseEnOverlays[caseData.value.id] : undefined
)
const lightboxSrc = ref<string | null>(null)
const assetBase = import.meta.env.BASE_URL

const resolveAssetUrl = (src: string): string => {
  if (src.startsWith('http') || src.startsWith('data:')) return src
  return `${assetBase}${src.replace(/^\/+/, '')}`
}

const highlightAll = () => {
  nextTick(() => {
    Prism.highlightAll()
  })
}

const prismLang = (lang: string): string => {
  const map: Record<string, string> = {
    js: 'javascript',
    ts: 'typescript',
    sh: 'bash',
    shell: 'bash',
    golang: 'go',
    yml: 'yaml',
    properties: 'properties',
    'c++': 'cpp',
    cplusplus: 'cpp'
  }
  return map[lang.toLowerCase()] || lang.toLowerCase()
}

const sectionNumber = (idx: number): string => String(idx + 1).padStart(2, '0')

const benevolenceContent = computed(() => {
  if (!caseData.value?.reportSections) return null
  for (const section of caseData.value.reportSections) {
    if (section.contents) {
      const found = section.contents.find((c) => c.type === 'info-box' && c.text.includes('善意'))
      if (found && found.type === 'info-box') return found
    }
    if (section.body && section.heading.includes('善意')) {
      return { type: 'info-box' as const, icon: 'fas fa-heart', text: section.body }
    }
  }
  return null
})

const displaySections = computed(() => {
  if (!caseData.value?.reportSections) return []
  return caseData.value.reportSections.filter((s) => {
    if (s.contents) {
      return !s.contents.some((c) => c.type === 'info-box' && c.text.includes('善意'))
    }
    return !(s.body && s.heading.includes('善意'))
  })
})

const displayQuote = computed(() => {
  if (!caseData.value?.researcherQuote) return null
  if (enOverlay.value?.researcherQuote) return enOverlay.value.researcherQuote
  return caseData.value.researcherQuote
})

const adjacentCases = computed(() => {
  const idx = allCases.value.findIndex((c) => c.id === route.params.id)
  if (idx === -1) return { prev: null, next: null }
  return {
    prev: idx > 0 ? allCases.value[idx - 1] : null,
    next: idx < allCases.value.length - 1 ? allCases.value[idx + 1] : null
  }
})

function caseTitleFor(id: string, fallback: string): string {
  return isEn.value ? (caseEnOverlays[id]?.title ?? fallback) : fallback
}

function contentKey(c: ReportContent, idx: number): string {
  return `${c.type}-${idx}`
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

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && lightboxSrc.value) {
    lightboxSrc.value = null
  }
}

onMounted(() => {
  highlightAll()
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})

watch(
  () => route.params.id,
  () => {
    highlightAll()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
)
</script>

<template>
  <div v-if="caseData" class="nz-dossier">
    <section class="nz-page-hero">
      <div class="nz-container">
        <div class="nz-dossier__crumb">
          <button type="button" class="nz-btn nz-btn--outline nz-btn--sm" @click="router.push('/')">
            <i class="fas fa-arrow-left"></i>
            <span>{{ t.caseDetail.back }}</span>
          </button>
          <span v-if="caseData.cnvdId" class="nz-badge nz-badge--bronze">{{ caseData.cnvdId }}</span>
          <span class="nz-sev-pill" :data-severity="caseData.severity">
            <span class="nz-sev-pill__dot"></span>
            {{ t.severity[caseData.severity] }}
          </span>
          <span v-if="caseData.cvss" class="nz-badge nz-badge--cinnabar">
            CVSS {{ caseData.cvss.toFixed(1) }}
          </span>
        </div>

        <h1 class="nz-h1 nz-dossier__title">{{ enOverlay?.title ?? caseData.title }}</h1>
        <p class="nz-dossier__desc">{{ enOverlay?.description ?? caseData.description }}</p>

        <div class="nz-dossier__specs">
          <div class="nz-dossier__spec">
            <span class="nz-dossier__spec-k">{{ t.caseDetail.discovered }}</span>
            <span class="nz-dossier__spec-v">
              {{ caseData.date }}
              <template v-if="caseData.updatedDate"> ({{ t.caseDetail.revised }} {{ caseData.updatedDate }})</template>
            </span>
          </div>
          <div class="nz-dossier__spec">
            <span class="nz-dossier__spec-k">{{ t.caseDetail.target }}</span>
            <span class="nz-dossier__spec-v">{{ enOverlay?.target ?? caseData.target }}</span>
          </div>
          <div class="nz-dossier__spec">
            <span class="nz-dossier__spec-k">{{ t.caseDetail.region }}</span>
            <span class="nz-dossier__spec-v">{{ enOverlay?.country ?? caseData.country }}</span>
          </div>
          <div v-if="caseData.framework" class="nz-dossier__spec">
            <span class="nz-dossier__spec-k">{{ t.caseDetail.stack }}</span>
            <span class="nz-dossier__spec-v">{{ caseData.framework }}</span>
          </div>
        </div>

        <div v-if="caseData.cnvdLifecycle" class="nz-dossier__lifecycle">
          <span class="seal-stamp seal-stamp--mini">CNVD</span>
          <span v-if="caseData.cnvdLifecycle.published">{{ t.caseDetail.cnvdPublished }}<strong>{{ caseData.cnvdLifecycle.published }}</strong></span>
          <span v-if="caseData.cnvdLifecycle.submitted">{{ t.caseDetail.cnvdSubmitted }}<strong>{{ caseData.cnvdLifecycle.submitted }}</strong></span>
          <span v-if="caseData.cnvdLifecycle.archived">{{ t.caseDetail.cnvdArchived }}<strong>{{ caseData.cnvdLifecycle.archived }}</strong></span>
          <span v-if="caseData.cnvdLifecycle.vector" class="nz-dossier__vector">{{ caseData.cnvdLifecycle.vector }}</span>
        </div>

        <div v-if="caseData.tags.length > 0" class="nz-dossier__tags">
          <span v-for="tag in caseData.tags" :key="tag.label" class="nz-badge nz-badge--muted">
            <i :class="formatFaIcon(tag.icon)"></i>
            {{ localizeTag(tag.label, locale, caseData.id) }}
          </span>
        </div>
      </div>
    </section>

    <section class="nz-band nz-band--compact">
      <div class="nz-container nz-dossier__layout">
        <aside class="nz-dossier__aside">
          <div v-if="displaySections.length > 0" class="nz-card nz-toc-box">
            <div class="nz-toc-box__head">
              <span class="nz-eyebrow" style="margin: 0">{{ t.caseDetail.tocTitle }}</span>
              <span class="seal-stamp seal-stamp--mini">{{ t.caseDetail.tocSeal }}</span>
            </div>
            <ol class="nz-toc-list">
              <li v-for="(section, sIdx) in displaySections" :key="sIdx">
                <a :href="`#section-${sIdx}`" class="nz-toc-link">
                  <span class="nz-toc-num">{{ sectionNumber(sIdx) }}</span>
                  <span>{{ section.heading }}</span>
                </a>
              </li>
            </ol>
          </div>

          <div v-if="caseData.attachments && caseData.attachments.length > 0" class="nz-card nz-attach-box">
            <div class="nz-toc-box__head">
              <span class="nz-eyebrow" style="margin: 0">{{ t.caseDetail.attachmentsTitle }}</span>
              <span class="nz-badge nz-badge--bronze">{{ caseData.attachments.length }}</span>
            </div>
            <div class="nz-attach-list">
              <a
                v-for="att in caseData.attachments"
                :key="att.url"
                :href="resolveAssetUrl(att.url)"
                target="_blank"
                rel="noopener noreferrer"
                download
                class="nz-attach-item"
              >
                <i :class="att.type === 'pdf' ? 'fas fa-file-pdf' : 'fas fa-file-lines'"></i>
                <div class="nz-attach-item__body">
                  <span class="nz-attach-item__name">{{ att.label }}</span>
                  <span v-if="att.description" class="nz-attach-item__desc">{{ att.description }}</span>
                </div>
                <i class="fas fa-download nz-attach-item__dl"></i>
              </a>
            </div>
          </div>

          <div v-if="caseData.references && caseData.references.length > 0" class="nz-card nz-attach-box">
            <div class="nz-toc-box__head">
              <span class="nz-eyebrow" style="margin: 0">{{ t.caseDetail.referencesTitle }}</span>
            </div>
            <div class="nz-ref-list">
              <a
                v-for="refItem in caseData.references"
                :key="refItem.url"
                :href="refItem.url"
                target="_blank"
                rel="noopener noreferrer"
                class="nz-ref-link"
              >
                <span>{{ refItem.label }}</span>
                <i class="fas fa-arrow-up-right-from-square"></i>
              </a>
            </div>
          </div>
        </aside>

        <div class="nz-dossier__main">
          <div v-if="t.caseDetail.archivalNotice" class="nz-callout nz-callout--pearl">
            <div class="nz-callout__label">
              <i class="fas fa-language"></i>
              <span>Bilingual Archival Note</span>
            </div>
            <p class="nz-callout__text">{{ t.caseDetail.archivalNotice }}</p>
          </div>

          <div v-if="benevolenceContent" class="nz-callout nz-callout--cinnabar">
            <div class="nz-callout__label">
              <span class="seal-stamp seal-stamp--mini">{{ t.caseDetail.disclosureSeal }}</span>
              <span>{{ t.caseDetail.disclosureTitle }}</span>
            </div>
            <p class="nz-callout__text">{{ benevolenceContent.text }}</p>
          </div>

          <blockquote v-if="displayQuote" class="nz-quote-card">
            <div class="nz-eyebrow" style="margin-bottom: 0.5rem">{{ t.caseDetail.researcherNoteEyebrow }}</div>
            <p class="nz-quote-card__text">“{{ displayQuote.quote }}”</p>
            <ul class="nz-quote-card__points">
              <li v-for="(pt, pi) in displayQuote.points" :key="pi">{{ pt }}</li>
            </ul>
          </blockquote>

          <article
            v-for="(section, sIdx) in displaySections"
            :key="sIdx"
            :id="`section-${sIdx}`"
            class="nz-card nz-report-section"
          >
            <div class="nz-report-section__head">
              <span class="nz-report-section__num">{{ sectionNumber(sIdx) }}</span>
              <h2 class="nz-report-section__title">{{ section.heading }}</h2>
            </div>

            <div class="nz-report-section__body">
              <template v-if="section.contents && section.contents.length > 0">
                <template v-for="(content, cIdx) in section.contents" :key="contentKey(content, cIdx)">
                  <p v-if="content.type === 'paragraph'" class="nz-prose-p">{{ content.text }}</p>

                  <h3 v-else-if="content.type === 'subheading'" class="nz-prose-h3">
                    {{ content.text }}
                  </h3>

                  <div v-else-if="content.type === 'code'" class="nz-code-block">
                    <div class="nz-code-block__head">
                      <span class="nz-code-block__lang">{{ content.language }}</span>
                      <button
                        type="button"
                        class="nz-code-block__copy"
                        @click="(e) => copyCode(content.code, e as MouseEvent)"
                      >
                        {{ t.caseDetail.copy }}
                      </button>
                    </div>
                    <pre><code :class="`language-${prismLang(content.language)}`">{{ content.code }}</code></pre>
                  </div>

                  <ul v-else-if="content.type === 'list'" class="nz-prose-list">
                    <li v-for="(item, li) in content.items" :key="li">{{ item }}</li>
                  </ul>

                  <div v-else-if="content.type === 'table'" class="nz-table-wrap">
                    <table class="nz-table">
                      <thead>
                        <tr>
                          <th v-for="(h, hi) in content.headers" :key="hi">{{ h }}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="(row, ri) in content.rows" :key="ri">
                          <td v-for="(cell, ci) in row" :key="ci">{{ cell }}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <figure v-else-if="content.type === 'image'" class="nz-figure">
                    <img
                      :src="resolveAssetUrl(content.src)"
                      :alt="content.alt || ''"
                      loading="lazy"
                      @click="lightboxSrc = resolveAssetUrl(content.src)"
                    />
                    <figcaption v-if="content.caption">{{ content.caption }}</figcaption>
                  </figure>

                  <div v-else-if="content.type === 'info-box'" class="nz-callout nz-callout--pearl">
                    <div class="nz-callout__label">
                      <i :class="formatFaIcon(content.icon, 'fas fa-circle-info')"></i>
                      <span>{{ t.caseDetail.tipLabel }}</span>
                    </div>
                    <p class="nz-callout__text">{{ content.text }}</p>
                  </div>

                  <div v-else-if="content.type === 'warning-box'" class="nz-callout nz-callout--cinnabar">
                    <div class="nz-callout__label">
                      <i :class="formatFaIcon(content.icon, 'fas fa-triangle-exclamation')"></i>
                      <span>{{ t.caseDetail.warnLabel }}</span>
                    </div>
                    <p class="nz-callout__text">{{ content.text }}</p>
                  </div>

                  <div v-else-if="content.type === 'success-box'" class="nz-callout nz-callout--jade">
                    <div class="nz-callout__label">
                      <i :class="formatFaIcon(content.icon, 'fas fa-circle-check')"></i>
                      <span>{{ t.caseDetail.successLabel }}</span>
                    </div>
                    <p class="nz-callout__text">{{ content.text }}</p>
                  </div>

                  <div v-else-if="content.type === 'impact-grid'" class="nz-impact-grid">
                    <div v-for="(card, ci) in content.cards" :key="ci" class="nz-impact-card">
                      <div class="nz-impact-card__head">
                        <i :class="formatFaIcon(card.icon, 'fas fa-shield-halved')"></i>
                        <h4>{{ card.title }}</h4>
                      </div>
                      <p>{{ card.desc }}</p>
                    </div>
                  </div>

                  <div v-else-if="content.type === 'conclusion'" class="nz-conclusion">
                    <div class="nz-eyebrow" style="margin-bottom: 0.45rem">{{ t.caseDetail.conclusionEyebrow }}</div>
                    <h3>{{ content.title }}</h3>
                    <p>{{ content.text }}</p>
                  </div>
                </template>
              </template>

              <template v-else>
                <p v-if="section.body" class="nz-prose-p">{{ section.body }}</p>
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
                  <pre><code :class="section.codeLang ? `language-${prismLang(section.codeLang)}` : ''">{{ section.codeBlock }}</code></pre>
                </div>
                <ul v-if="section.listItems && section.listItems.length > 0" class="nz-prose-list">
                  <li v-for="(item, li) in section.listItems" :key="li">{{ item }}</li>
                </ul>
              </template>
            </div>
          </article>

          <nav class="nz-dossier__pager" aria-label="Adjacent Dossiers">
            <RouterLink
              v-if="adjacentCases.prev"
              :to="`/case/${adjacentCases.prev.id}`"
              class="nz-card nz-card--interactive nz-pager-card"
            >
              <span class="nz-pager-card__dir"><i class="fas fa-arrow-left"></i> {{ t.caseDetail.prevCase }}</span>
              <span class="nz-pager-card__title">{{ caseTitleFor(adjacentCases.prev.id, adjacentCases.prev.title) }}</span>
            </RouterLink>
            <div v-else></div>

            <RouterLink
              v-if="adjacentCases.next"
              :to="`/case/${adjacentCases.next.id}`"
              class="nz-card nz-card--interactive nz-pager-card nz-pager-card--right"
            >
              <span class="nz-pager-card__dir">{{ t.caseDetail.nextCase }} <i class="fas fa-arrow-right"></i></span>
              <span class="nz-pager-card__title">{{ caseTitleFor(adjacentCases.next.id, adjacentCases.next.title) }}</span>
            </RouterLink>
          </nav>
        </div>
      </div>
    </section>

    <Teleport to="body">
      <div v-if="lightboxSrc" class="nz-lightbox" @click="lightboxSrc = null">
        <img :src="lightboxSrc" class="nz-lightbox__img" alt="Evidence Preview" @click.stop />
        <button type="button" class="nz-lightbox__close" aria-label="Close Preview" @click="lightboxSrc = null">
          <i class="fas fa-xmark"></i>
        </button>
      </div>
    </Teleport>
  </div>

  <div v-else class="nz-page-hero">
    <div class="nz-container">
      <div class="nz-empty">
        <div class="nz-empty__icon"><i class="fas fa-file-circle-xmark"></i></div>
        <h2 class="nz-h2" style="margin-bottom: 0.75rem">{{ t.caseDetail.notFoundTitle }}</h2>
        <p class="nz-lead" style="margin-bottom: 1.5rem">
          {{ t.caseDetail.notFoundDescPrefix }} <code>{{ route.params.id }}</code> {{ t.caseDetail.notFoundDescSuffix }}
        </p>
        <RouterLink to="/" class="nz-btn nz-btn--primary">{{ t.caseDetail.back }}</RouterLink>
      </div>
    </div>
  </div>
</template>
