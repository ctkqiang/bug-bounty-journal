<script setup lang="ts">
import type { GitHubProject } from '@/models/Project'

interface Props {
  project: GitHubProject
}

const props = defineProps<Props>()

const languageColors: Record<string, string> = {
  Go: '#5EA7BE',
  Python: '#D4A359',
  Java: '#C85A32',
  'C++': '#C8232C',
  C: '#8E8479',
  Rust: '#B97846',
  TypeScript: '#4A839E',
  JavaScript: '#C4A24E',
  Dart: '#4D8B6F'
}

function langColor(lang: string | null): string {
  if (!lang) return 'var(--muted-foreground)'
  return languageColors[lang] ?? 'var(--bronze)'
}
</script>

<template>
  <a
    :href="props.project.url"
    target="_blank"
    rel="noopener noreferrer"
    class="nz-card nz-card--interactive nz-proj-card"
  >
    <div class="nz-proj-card__inner">
      <div class="nz-proj-card__head">
        <div class="nz-proj-card__title-wrap">
          <h3 class="nz-proj-card__name">{{ props.project.name }}</h3>
          <span v-if="props.project.isFork" class="nz-badge nz-badge--pearl">FORK</span>
        </div>
        <i class="fas fa-arrow-up-right-from-square nz-proj-card__ext"></i>
      </div>

      <p class="nz-proj-card__desc">{{ props.project.description }}</p>

      <div v-if="props.project.topics.length > 0" class="nz-proj-card__topics">
        <span
          v-for="topic in props.project.topics.slice(0, 4)"
          :key="topic"
          class="nz-badge nz-badge--muted"
        >
          {{ topic }}
        </span>
      </div>

      <div class="nz-proj-card__foot">
        <div class="nz-proj-card__stats">
          <span v-if="props.project.language" class="nz-proj-card__lang">
            <span class="nz-proj-card__dot" :style="{ backgroundColor: langColor(props.project.language) }"></span>
            {{ props.project.language }}
          </span>
          <span class="nz-proj-card__metric">
            <i class="fas fa-star"></i>
            {{ props.project.stars }}
          </span>
          <span class="nz-proj-card__metric">
            <i class="fas fa-code-branch"></i>
            {{ props.project.forks }}
          </span>
        </div>
        <span class="nz-proj-card__date">{{ props.project.updatedAt }}</span>
      </div>
    </div>
  </a>
</template>

<style scoped>
.nz-proj-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.nz-proj-card__inner {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.35rem 1.45rem;
  gap: 0.8rem;
}

.nz-proj-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.nz-proj-card__title-wrap {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.nz-proj-card__name {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--foreground);
  transition: color var(--transition-fast);
}

.nz-proj-card:hover .nz-proj-card__name {
  color: var(--cinnabar);
}

.nz-proj-card__ext {
  font-size: 0.75rem;
  color: var(--muted-foreground);
  margin-top: 0.25rem;
  transition: color var(--transition-fast), transform var(--transition-fast);
}

.nz-proj-card:hover .nz-proj-card__ext {
  color: var(--bronze);
  transform: translate(2px, -2px);
}

.nz-proj-card__desc {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.65;
  color: var(--muted-foreground);
  flex: 1;
}

.nz-proj-card__topics {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.nz-proj-card__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid color-mix(in srgb, var(--border) 75%, transparent);
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--muted-foreground);
}

.nz-proj-card__stats {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.nz-proj-card__lang {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  color: var(--foreground);
}

.nz-proj-card__dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
}

.nz-proj-card__metric {
  display: inline-flex;
  align-items: center;
  gap: 0.28rem;
}

.nz-proj-card__metric i {
  font-size: 0.7rem;
  color: var(--bronze);
}

.nz-proj-card__date {
  font-size: 0.7rem;
}
</style>
