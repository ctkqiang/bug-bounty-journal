<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useIncidents } from '@/viewmodels/useIncidents'
import { useLocale } from '@/composables/useLocale'
import { useAnimeReveal } from '@/composables/useAnimeReveal'
import { incidentEnOverlays } from '@/i18n/content'
import IncidentCard from '@/components/IncidentCard.vue'
import '@/styles/incidents.css'

const { searchQuery, filteredIncidents } = useIncidents()
const { isEn, t } = useLocale()
const pageRef = ref<HTMLElement>()
const lightboxSrc = ref<string | null>(null)
const assetBase = import.meta.env.BASE_URL

useAnimeReveal(pageRef)

const resolveImageSrc = (src: string): string => {
  if (src.startsWith('http') || src.startsWith('data:')) return src
  return `${assetBase}${src.replace(/^\/+/, '')}`
}

function normalizePhaseImage(img: string | { src: string; caption?: string; note?: string }) {
  if (typeof img === 'string') {
    return { src: resolveImageSrc(img), caption: '', note: '' }
  }
  return {
    src: resolveImageSrc(img.src),
    caption: img.caption || '',
    note: img.note || ''
  }
}

function enOf(id: string) {
  return isEn.value ? incidentEnOverlays[id] : undefined
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && lightboxSrc.value) lightboxSrc.value = null
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <div ref="pageRef" class="nz-incidents-page">
    <section class="nz-page-hero">
      <div class="nz-container nz-page-hero__inner">
        <div>
          <div class="nz-eyebrow">
            <span>{{ t.incidents.eyebrow }}</span>
            <span class="nz-eyebrow__rule"></span>
          </div>
          <h1 class="nz-h1" style="font-size: clamp(2.1rem, 4.5vw, 3.35rem)">{{ t.incidents.title }}</h1>
          <p class="nz-lead">{{ t.incidents.lead }}</p>
        </div>
        <span class="seal-stamp seal-stamp--badge">{{ t.incidents.seal }}</span>
      </div>
    </section>

    <section class="nz-band nz-band--compact">
      <div class="nz-container">
        <div class="nz-inc-toolbar" data-reveal>
          <div class="nz-search-field" style="max-width: 24rem">
            <i class="fas fa-magnifying-glass nz-search-field__icon"></i>
            <input
              v-model="searchQuery"
              type="text"
              class="nz-search-field__input"
              :placeholder="t.incidents.searchPlaceholder"
            />
          </div>
          <span class="nz-badge nz-badge--bronze">
            {{ t.incidents.countPrefix }} {{ filteredIncidents.length }} {{ t.incidents.countSuffix }}
          </span>
        </div>

        <div v-if="filteredIncidents.length > 0" class="nz-inc-list">
          <article
            v-for="incident in filteredIncidents"
            :key="incident.id"
            class="nz-card nz-inc-article"
            data-reveal
          >
            <IncidentCard :incident="incident" @preview="(src) => (lightboxSrc = src)" />

            <div v-if="incident.technicalDetails?.length || incident.dnsQuery" class="nz-inc-intel">
              <div class="nz-eyebrow">{{ t.incidents.intelEyebrow }}</div>

              <div v-if="incident.technicalDetails?.length" class="nz-inc-specs">
                <div
                  v-for="spec in (enOf(incident.id)?.technicalDetails ?? incident.technicalDetails)"
                  :key="spec.label"
                  class="nz-inc-spec"
                >
                  <span class="nz-inc-spec__k">{{ spec.label }}</span>
                  <span class="nz-inc-spec__v">{{ spec.value }}</span>
                </div>
              </div>

              <div v-if="incident.dnsQuery" class="nz-code-block" style="margin-top: 1rem">
                <div class="nz-code-block__head">
                  <span class="nz-code-block__lang">DNS · DIG OUTPUT</span>
                </div>
                <pre><code>{{ incident.dnsQuery }}</code></pre>
              </div>

              <p v-if="incident.securityAnalysis" class="nz-inc-analysis">
                <strong>{{ t.incidents.analysisLabel }}</strong>{{ enOf(incident.id)?.securityAnalysis ?? incident.securityAnalysis }}
              </p>
            </div>

            <div v-if="incident.phases && incident.phases.length > 0" class="nz-inc-timeline">
              <div class="nz-eyebrow">{{ t.incidents.timelineEyebrow }}</div>

              <div class="nz-timeline-spine">
                <div
                  v-for="(phase, pi) in incident.phases"
                  :key="pi"
                  class="nz-timeline-node"
                >
                  <span class="nz-timeline-dot" :data-tone="phase.color"></span>
                  <div class="nz-timeline-card">
                    <h3 class="nz-timeline-title">{{ enOf(incident.id)?.phases[pi]?.phase ?? phase.phase }}</h3>
                    <p class="nz-timeline-desc">{{ enOf(incident.id)?.phases[pi]?.description ?? phase.description }}</p>

                    <div v-if="phase.dialogues?.length" class="nz-dialogues">
                      <div
                        v-for="(dlg, di) in phase.dialogues"
                        :key="di"
                        class="nz-dialogue"
                        :class="dlg.isAttacker ? 'is-attacker' : 'is-defender'"
                      >
                        <span class="nz-dialogue__speaker">
                          {{ isEn ? (dlg.isAttacker ? 'Attacker' : 'Defender') : dlg.speaker }}
                        </span>
                        <span class="nz-dialogue__text">{{ dlg.text }}</span>
                      </div>
                    </div>

                    <ul v-if="(enOf(incident.id)?.phases[pi]?.listItems ?? phase.listItems)?.length" class="nz-inc-ul">
                      <li v-for="(li, lIdx) in (enOf(incident.id)?.phases[pi]?.listItems ?? phase.listItems)" :key="lIdx">{{ li }}</li>
                    </ul>

                    <div v-if="phase.images?.length" class="nz-phase-imgs">
                      <figure
                        v-for="(rawImg, ii) in phase.images"
                        :key="ii"
                        class="nz-phase-fig"
                      >
                        <img
                          :src="normalizePhaseImage(rawImg).src"
                          :alt="normalizePhaseImage(rawImg).caption || `${incident.title} - ${phase.phase}`"
                          loading="lazy"
                          @click="lightboxSrc = normalizePhaseImage(rawImg).src"
                        />
                        <figcaption v-if="normalizePhaseImage(rawImg).caption || normalizePhaseImage(rawImg).note">
                          <span v-if="normalizePhaseImage(rawImg).caption">{{ normalizePhaseImage(rawImg).caption }}</span>
                          <span v-if="normalizePhaseImage(rawImg).note" class="nz-phase-fig__note">
                            {{ normalizePhaseImage(rawImg).note }}
                          </span>
                        </figcaption>
                      </figure>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="(enOf(incident.id)?.preventionGuide ?? incident.preventionGuide)?.length" class="nz-inc-guide">
              <div class="nz-eyebrow">{{ t.incidents.guideEyebrow }}</div>
              <ul class="nz-inc-ul">
                <li v-for="(tip, ti) in (enOf(incident.id)?.preventionGuide ?? incident.preventionGuide)" :key="ti">{{ tip }}</li>
              </ul>
            </div>

            <div v-if="incident.summary" class="nz-inc-summary">
              <span class="seal-stamp seal-stamp--mini">{{ t.incidents.summarySeal }}</span>
              <p>{{ enOf(incident.id)?.summary ?? incident.summary }}</p>
            </div>
          </article>
        </div>

        <div v-else class="nz-empty">
          <div class="nz-empty__icon"><i class="fas fa-radar"></i></div>
          <p>{{ t.incidents.empty }}</p>
        </div>
      </div>
    </section>

    <Teleport to="body">
      <div v-if="lightboxSrc" class="nz-lightbox" @click="lightboxSrc = null">
        <img :src="lightboxSrc" class="nz-lightbox__img" alt="Field Evidence Preview" @click.stop />
        <button type="button" class="nz-lightbox__close" aria-label="Close Preview" @click="lightboxSrc = null">
          <i class="fas fa-xmark"></i>
        </button>
      </div>
    </Teleport>
  </div>
</template>
