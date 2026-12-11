<script setup lang="ts">
import { computed } from 'vue'
import type { VulnerabilityCase } from '@/models/Case'
import { formatFaIcon } from '@/utils/icons'
import { useLocale } from '@/composables/useLocale'
import { caseEnOverlays, localizeTag } from '@/i18n/content'
import '@/styles/case-card.css'

interface Props {
  caseData: VulnerabilityCase
  featured?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  featured: false
})

const { locale, isEn, t } = useLocale()

const enOverlay = computed(() => (isEn.value ? caseEnOverlays[props.caseData.id] : undefined))
const displayTitle = computed(() => enOverlay.value?.title ?? props.caseData.title)
const displayDesc = computed(() => enOverlay.value?.description ?? props.caseData.description)
const displayTarget = computed(() => enOverlay.value?.target ?? props.caseData.target)
const displayCountry = computed(() => enOverlay.value?.country ?? props.caseData.country)

const sectionCount = computed(() => {
  if (!props.caseData.reportSections) return 0
  return props.caseData.reportSections.filter((s) => !s.heading.includes('善意')).length
})

const attachmentCount = computed(() => props.caseData.attachments?.length ?? 0)
</script>

<template>
  <RouterLink
    :to="`/case/${props.caseData.id}`"
    class="nz-card nz-card--interactive nz-case-card"
    :class="{ 'nz-card--crown nz-case-card--featured': props.featured }"
    :data-severity="props.caseData.severity"
  >
    <div class="nz-case-card__inner">
      <div class="nz-case-card__top">
        <time class="nz-case-card__date" :datetime="props.caseData.date">
          {{ props.caseData.date }}
        </time>
        <span class="nz-sev-pill" :data-severity="props.caseData.severity">
          <span class="nz-sev-pill__dot"></span>
          {{ t.severity[props.caseData.severity] }}
        </span>
      </div>

      <div v-if="props.caseData.cnvdId" class="nz-case-card__cnvd-row">
        <span class="nz-badge nz-badge--bronze">{{ props.caseData.cnvdId }}</span>
      </div>

      <h3 class="nz-case-card__title">{{ displayTitle }}</h3>

      <p class="nz-case-card__desc">{{ displayDesc }}</p>

      <div class="nz-case-card__facts">
        <span v-if="props.caseData.cvss" class="nz-case-card__fact">
          <span class="nz-case-card__fact-k">CVSS</span>
          <strong class="nz-case-card__fact-v">{{ props.caseData.cvss.toFixed(1) }}</strong>
        </span>
        <span class="nz-case-card__fact">
          <span class="nz-case-card__fact-k">TARGET</span>
          <strong class="nz-case-card__fact-v">{{ displayTarget }}</strong>
        </span>
        <span v-if="props.caseData.framework" class="nz-case-card__fact">
          <span class="nz-case-card__fact-k">STACK</span>
          <strong class="nz-case-card__fact-v">{{ props.caseData.framework }}</strong>
        </span>
      </div>

      <div class="nz-case-card__tags">
        <span
          v-for="tag in props.caseData.tags.slice(0, 5)"
          :key="tag.label"
          class="nz-badge nz-badge--muted"
        >
          <i :class="formatFaIcon(tag.icon)"></i>
          {{ localizeTag(tag.label, locale, props.caseData.id) }}
        </span>
      </div>

      <div class="nz-case-card__foot">
        <div class="nz-case-card__foot-meta">
          <span>{{ displayCountry }}</span>
          <span v-if="sectionCount > 0">· {{ sectionCount }} {{ t.caseCard.chapters }}</span>
          <span v-if="attachmentCount > 0" class="nz-case-card__attach">
            · <i class="fas fa-paperclip"></i> {{ attachmentCount }} {{ t.caseCard.attachments }}
          </span>
        </div>
        <span class="nz-case-card__cta">
          {{ t.caseCard.cta }}
          <i class="fas fa-arrow-right"></i>
        </span>
      </div>
    </div>
  </RouterLink>
</template>
