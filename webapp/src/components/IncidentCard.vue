<script setup lang="ts">
import { computed } from 'vue'
import type { Incident } from '@/models/Incident'
import { useLocale } from '@/composables/useLocale'
import { incidentEnOverlays } from '@/i18n/content'

interface Props {
  incident: Incident
}

const props = defineProps<Props>()

const emit = defineEmits<{
  preview: [src: string]
}>()

const { isEn, t } = useLocale()
const en = computed(() => (isEn.value ? incidentEnOverlays[props.incident.id] : undefined))
const assetBase = import.meta.env.BASE_URL

const resolveImageSrc = (src: string): string => {
  if (src.startsWith('http') || src.startsWith('data:')) return src
  return `${assetBase}${src.replace(/^\/+/, '')}`
}
</script>

<template>
  <header class="nz-inc-head">
    <div class="nz-inc-head__meta">
      <span class="seal-stamp seal-stamp--mini">{{ t.incidents.cardSeal }}</span>
      <time class="nz-inc-head__date" :datetime="props.incident.date">{{ props.incident.date }}</time>
      <div class="nz-inc-head__tags">
        <span v-for="tag in (en?.tags ?? props.incident.tags)" :key="tag" class="nz-badge nz-badge--bronze">
          {{ tag }}
        </span>
      </div>
    </div>

    <h2 class="nz-inc-head__title">{{ en?.title ?? props.incident.title }}</h2>
    <p class="nz-inc-head__desc">{{ en?.description ?? props.incident.description }}</p>

    <div v-if="props.incident.imageAsset" class="nz-inc-head__cover">
      <img
        :src="resolveImageSrc(props.incident.imageAsset)"
        :alt="en?.title ?? props.incident.title"
        loading="lazy"
        @click="emit('preview', resolveImageSrc(props.incident.imageAsset))"
      />
    </div>
  </header>
</template>

<style scoped>
.nz-inc-head {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.nz-inc-head__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
}

.nz-inc-head__date {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  color: var(--bronze);
}

.nz-inc-head__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.nz-inc-head__title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(1.5rem, 2.5vw, 2.05rem);
  font-weight: 700;
  color: var(--foreground);
}

.nz-inc-head__desc {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.8;
  color: var(--muted-foreground);
  max-width: 52rem;
}

.nz-inc-head__cover {
  margin-top: 0.5rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  overflow: hidden;
  max-height: 360px;
  background-color: var(--muted);
  cursor: zoom-in;
}

.nz-inc-head__cover img {
  width: 100%;
  height: 100%;
  max-height: 360px;
  object-fit: cover;
  transition: transform 0.45s var(--ease-editorial);
}

.nz-inc-head__cover:hover img {
  transform: scale(1.015);
}
</style>
