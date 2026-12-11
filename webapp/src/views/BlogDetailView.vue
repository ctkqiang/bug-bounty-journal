<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBlog } from '@/viewmodels/useBlog'
import { useLocale } from '@/composables/useLocale'
import { blogEnOverlays, localizeTag } from '@/i18n/content'
import '@/styles/blog-detail.css'

const route = useRoute()
const router = useRouter()
const { getPostById, allPosts } = useBlog()
const { locale, isEn, t } = useLocale()

const post = computed(() => getPostById(route.params.id as string))
const en = computed(() => (isEn.value && post.value ? blogEnOverlays[post.value.id] : undefined))

const contentParagraphs = computed(() => {
  if (!post.value?.content) return []
  return post.value.content.split('\n').filter((line) => line.trim().length > 0)
})

const relatedPosts = computed(() => {
  if (!post.value) return []
  const currentTags = new Set(post.value.tags)
  return allPosts.value
    .filter((p) => p.id !== post.value!.id && p.tags.some((tg) => currentTags.has(tg)))
    .slice(0, 3)
})

watch(
  () => route.params.id,
  () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
)
</script>

<template>
  <div v-if="post" class="nz-bd-page">
    <section class="nz-page-hero">
      <div class="nz-container nz-bd-narrow">
        <div class="nz-bd-crumb">
          <button type="button" class="nz-btn nz-btn--outline nz-btn--sm" @click="router.push('/blog')">
            <i class="fas fa-arrow-left"></i>
            <span>{{ t.blog.back }}</span>
          </button>
          <span class="nz-badge nz-badge--bronze">{{ post.date }}</span>
          <span class="nz-badge nz-badge--muted">{{ post.readTime }}</span>
        </div>

        <h1 class="nz-h1" style="font-size: clamp(1.9rem, 4vw, 2.95rem); margin-bottom: 1rem">
          {{ en?.title ?? post.title }}
        </h1>
        <p class="nz-lead">{{ en?.excerpt ?? post.excerpt }}</p>

        <div class="nz-bd-meta">
          <span class="seal-stamp seal-stamp--mini">{{ post.author.charAt(0) }}</span>
          <span class="nz-bd-author">{{ t.brand.author }}</span>
          <div class="nz-bd-tags">
            <span v-for="tag in post.tags" :key="tag" class="nz-badge nz-badge--muted">
              {{ localizeTag(tag, locale) }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <section class="nz-band nz-band--compact">
      <div class="nz-container nz-bd-narrow">
        <article class="nz-card nz-bd-article">
          <p v-for="(paragraph, idx) in contentParagraphs" :key="idx" class="nz-bd-p">
            {{ paragraph }}
          </p>
        </article>

        <section v-if="relatedPosts.length > 0" class="nz-bd-related">
          <div class="nz-eyebrow" style="margin-bottom: 1.25rem">
            <span>{{ t.blog.relatedEyebrow }}</span>
            <span class="nz-eyebrow__rule"></span>
          </div>

          <div class="nz-bd-related-grid">
            <RouterLink
              v-for="related in relatedPosts"
              :key="related.id"
              :to="{ name: 'blog-detail', params: { id: related.id } }"
              class="nz-card nz-card--interactive nz-bd-rel-card"
            >
              <span class="nz-bd-rel-card__date">{{ related.date }} · {{ related.readTime }}</span>
              <h3 class="nz-bd-rel-card__title">
                {{ isEn ? (blogEnOverlays[related.id]?.title ?? related.title) : related.title }}
              </h3>
              <p class="nz-bd-rel-card__excerpt">
                {{ isEn ? (blogEnOverlays[related.id]?.excerpt ?? related.excerpt) : related.excerpt }}
              </p>
            </RouterLink>
          </div>
        </section>
      </div>
    </section>
  </div>

  <div v-else class="nz-page-hero">
    <div class="nz-container">
      <div class="nz-empty">
        <div class="nz-empty__icon"><i class="fas fa-feather-pointed"></i></div>
        <h2 class="nz-h2" style="margin-bottom: 0.75rem">{{ t.blog.notFoundTitle }}</h2>
        <p class="nz-lead" style="margin-bottom: 1.5rem">
          {{ t.blog.notFoundDescPrefix }} <code>{{ route.params.id }}</code> {{ t.blog.notFoundDescSuffix }}
        </p>
        <RouterLink to="/blog" class="nz-btn nz-btn--primary">{{ t.blog.back }}</RouterLink>
      </div>
    </div>
  </div>
</template>
