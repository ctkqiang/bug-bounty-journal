<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  dataSecurityLawChapters,
  responsibleDisclosurePrinciples,
  complianceFrameworks
} from '@/data/compliance'
import { complianceEnData } from '@/i18n/content'
import { useLocale } from '@/composables/useLocale'
import { useAnimeReveal } from '@/composables/useAnimeReveal'
import RelicGlyph from '@/components/RelicGlyph.vue'

const { isEn, t } = useLocale()
const pageRef = ref<HTMLElement>()
useAnimeReveal(pageRef)

const principles = computed(() =>
  isEn.value ? complianceEnData.principles : responsibleDisclosurePrinciples
)

const chapters = computed(() =>
  dataSecurityLawChapters.map((ch, idx) =>
    isEn.value ? { ...ch, ...complianceEnData.chapters[idx] } : ch
  )
)

const frameworks = computed(() =>
  isEn.value ? complianceEnData.frameworks : complianceFrameworks
)
</script>

<template>
  <div ref="pageRef" class="nz-compliance-page">
    <section class="nz-page-hero">
      <div class="nz-container nz-page-hero__inner">
        <div>
          <div class="nz-eyebrow">
            <span>{{ t.compliance.eyebrow }}</span>
            <span class="nz-eyebrow__rule"></span>
          </div>
          <h1 class="nz-h1" style="font-size: clamp(2.1rem, 4.5vw, 3.35rem)">{{ t.compliance.title }}</h1>
          <p class="nz-lead">{{ t.compliance.lead }}</p>
        </div>
        <span class="seal-stamp seal-stamp--badge">{{ t.compliance.seal }}</span>
      </div>
    </section>

    <section id="disclosure" class="nz-band nz-band--compact">
      <div class="nz-container">
        <div class="nz-section-head" data-reveal>
          <div class="nz-section-head__text">
            <div class="nz-eyebrow">
              <span>{{ t.compliance.sec1Eyebrow }}</span>
              <span class="nz-eyebrow__rule"></span>
            </div>
            <h2 class="nz-h2">{{ t.compliance.sec1Title }}</h2>
          </div>
          <RelicGlyph kind="seal" :size="40" />
        </div>

        <div class="nz-comp-grid">
          <div
            v-for="(item, idx) in principles"
            :key="item.title"
            class="nz-card nz-comp-card"
            data-reveal
          >
            <span class="nz-comp-num">{{ String(idx + 1).padStart(2, '0') }}</span>
            <h3 class="nz-h3">{{ item.title }}</h3>
            <p class="nz-comp-desc">{{ item.detail }}</p>
          </div>
        </div>
      </div>
    </section>

    <section id="data-security-law" class="nz-band nz-band--muted">
      <div class="nz-container">
        <div class="nz-section-head" data-reveal>
          <div class="nz-section-head__text">
            <div class="nz-eyebrow">
              <span>{{ t.compliance.sec2Eyebrow }}</span>
              <span class="nz-eyebrow__rule"></span>
            </div>
            <h2 class="nz-h2">{{ t.compliance.sec2Title }}</h2>
            <p class="nz-lead">{{ t.compliance.sec2Lead }}</p>
          </div>
          <span class="seal-stamp seal-stamp--badge">{{ t.compliance.sec2Seal }}</span>
        </div>

        <div class="nz-law-grid">
          <article
            v-for="ch in chapters"
            :key="ch.chapter"
            class="nz-card nz-law-card"
            data-reveal
          >
            <div class="nz-law-card__head">
              <span class="nz-badge nz-badge--bronze">{{ ch.chapter }}</span>
              <i :class="ch.icon"></i>
            </div>
            <h3 class="nz-h3">{{ ch.title }}</h3>
            <p class="nz-law-card__summary">{{ ch.summary }}</p>
            <ul class="nz-law-card__list">
              <li v-for="(pt, pi) in ch.keyPoints" :key="pi">{{ pt }}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="nz-band nz-band--compact">
      <div class="nz-container">
        <div class="nz-section-head" data-reveal>
          <div class="nz-section-head__text">
            <div class="nz-eyebrow">
              <span>{{ t.compliance.sec3Eyebrow }}</span>
              <span class="nz-eyebrow__rule"></span>
            </div>
            <h2 class="nz-h2">{{ t.compliance.sec3Title }}</h2>
          </div>
        </div>

        <div class="nz-fw-grid">
          <div
            v-for="fw in frameworks"
            :key="fw.code"
            class="nz-card nz-fw-card"
            data-reveal
          >
            <div class="nz-fw-card__top">
              <span class="nz-badge nz-badge--cinnabar">{{ fw.code }}</span>
              <span class="nz-fw-card__jur">{{ fw.jurisdiction }}</span>
            </div>
            <h3 class="nz-h3">{{ fw.name }}</h3>
            <p class="nz-comp-desc">{{ fw.summary }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.nz-comp-grid,
.nz-fw-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 768px) {
  .nz-comp-grid,
  .nz-fw-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.nz-comp-card,
.nz-fw-card {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.nz-comp-num {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--bronze);
  letter-spacing: 0.14em;
}

.nz-comp-desc {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.8;
  color: var(--muted-foreground);
}

.nz-law-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.35rem;
}

@media (min-width: 768px) {
  .nz-law-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1080px) {
  .nz-law-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.nz-law-card {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.nz-law-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nz-law-card__head i {
  color: var(--bronze);
}

.nz-law-card__summary {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.75;
  color: var(--muted-foreground);
}

.nz-law-card__list {
  margin: 0.25rem 0 0;
  padding-left: 1.15rem;
  font-size: 0.84rem;
  line-height: 1.7;
  color: var(--muted-foreground);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.nz-law-card__list li::marker {
  color: var(--cinnabar);
}

.nz-fw-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.nz-fw-card__jur {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--bronze);
}
</style>
