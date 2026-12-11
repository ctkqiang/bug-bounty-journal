<script setup lang="ts">
import { ref, computed } from 'vue'
import { useBlog } from '@/viewmodels/useBlog'
import { useLocale } from '@/composables/useLocale'
import { useAnimeReveal } from '@/composables/useAnimeReveal'
import { blogEnOverlays, localizeTag } from '@/i18n/content'
import '@/styles/blog.css'

const { searchQuery, selectedTag, allTags, filteredPosts } = useBlog()
const { locale, isEn, t } = useLocale()
const pageRef = ref<HTMLElement>()
useAnimeReveal(pageRef)

const featuredPost = computed(() => filteredPosts.value[0] ?? null)
const gridPosts = computed(() => filteredPosts.value.slice(1))

const toggleTag = (tag: string) => {
  selectedTag.value = selectedTag.value === tag ? null : tag
}
</script>

<template>
  <div ref="pageRef" class="nz-blog-page">
    <section class="nz-page-hero">
      <div class="nz-container nz-page-hero__inner">
        <div>
          <div class="nz-eyebrow">
            <span>{{ t.blog.eyebrow }}</span>
            <span class="nz-eyebrow__rule"></span>
          </div>
          <h1 class="nz-h1" style="font-size: clamp(2.1rem, 4.5vw, 3.35rem)">{{ t.blog.title }}</h1>
          <p class="nz-lead">{{ t.blog.lead }}</p>
        </div>
        <span class="seal-stamp seal-stamp--badge">{{ t.blog.seal }}</span>
      </div>
    </section>

    <section class="nz-band nz-band--compact">
      <div class="nz-container">
        <div class="nz-blog-controls" data-reveal>
          <div class="nz-search-field" style="max-width: 24rem">
            <i class="fas fa-magnifying-glass nz-search-field__icon"></i>
            <input
              v-model="searchQuery"
              type="text"
              class="nz-search-field__input"
              :placeholder="t.blog.searchPlaceholder"
            />
          </div>

          <div v-if="allTags.length > 0" class="nz-blog-tags-filter">
            <button
              type="button"
              class="nz-pill"
              :class="{ 'is-active': selectedTag === null }"
              @click="selectedTag = null"
            >
              {{ t.blog.allTags }}
            </button>
            <button
              v-for="tag in allTags"
              :key="tag"
              type="button"
              class="nz-pill"
              :class="{ 'is-active': selectedTag === tag }"
              @click="toggleTag(tag)"
            >
              {{ localizeTag(tag, locale) }}
            </button>
          </div>
        </div>

        <RouterLink
          v-if="featuredPost"
          :to="{ name: 'blog-detail', params: { id: featuredPost.id } }"
          class="nz-card nz-card--interactive nz-card--crown nz-blog-featured"
          data-reveal
        >
          <div class="nz-blog-featured__inner">
            <div class="nz-blog-featured__top">
              <span class="seal-stamp seal-stamp--mini">{{ t.blog.pinnedSeal }}</span>
              <span class="nz-badge nz-badge--bronze">{{ featuredPost.date }}</span>
              <span class="nz-badge nz-badge--muted">{{ featuredPost.readTime }}</span>
            </div>

            <h2 class="nz-blog-featured__title">
              {{ isEn ? (blogEnOverlays[featuredPost.id]?.title ?? featuredPost.title) : featuredPost.title }}
            </h2>
            <p class="nz-blog-featured__excerpt">
              {{ isEn ? (blogEnOverlays[featuredPost.id]?.excerpt ?? featuredPost.excerpt) : featuredPost.excerpt }}
            </p>

            <div class="nz-blog-featured__foot">
              <div class="nz-blog-tags">
                <span v-for="tag in featuredPost.tags" :key="tag" class="nz-badge nz-badge--muted">
                  {{ localizeTag(tag, locale) }}
                </span>
              </div>
              <span class="nz-blog-cta">{{ t.blog.readMore }} <i class="fas fa-arrow-right"></i></span>
            </div>
          </div>
        </RouterLink>

        <div v-if="gridPosts.length > 0" class="nz-blog-grid">
          <RouterLink
            v-for="post in gridPosts"
            :key="post.id"
            :to="{ name: 'blog-detail', params: { id: post.id } }"
            class="nz-card nz-card--interactive nz-blog-card"
            data-reveal
          >
            <div class="nz-blog-card__inner">
              <div class="nz-blog-card__meta">
                <span>{{ post.date }}</span>
                <span>{{ post.readTime }}</span>
              </div>
              <h2 class="nz-blog-card__title">
                {{ isEn ? (blogEnOverlays[post.id]?.title ?? post.title) : post.title }}
              </h2>
              <p class="nz-blog-card__excerpt">
                {{ isEn ? (blogEnOverlays[post.id]?.excerpt ?? post.excerpt) : post.excerpt }}
              </p>
              <div class="nz-blog-tags">
                <span v-for="tag in post.tags.slice(0, 4)" :key="tag" class="nz-badge nz-badge--muted">
                  {{ localizeTag(tag, locale) }}
                </span>
              </div>
              <div class="nz-blog-card__foot">
                <span>{{ t.brand.author }}</span>
                <span class="nz-blog-cta">{{ t.blog.readMore }} <i class="fas fa-arrow-right"></i></span>
              </div>
            </div>
          </RouterLink>
        </div>

        <div v-if="filteredPosts.length === 0" class="nz-empty">
          <div class="nz-empty__icon"><i class="fas fa-feather-pointed"></i></div>
          <p>{{ t.blog.empty }}</p>
        </div>

        <div class="nz-card nz-blog-wx" data-reveal>
          <div class="nz-blog-wx__inner">
            <span class="seal-stamp seal-stamp--badge">{{ t.blog.contactSeal }}</span>
            <div>
              <div class="nz-blog-wx__title">{{ t.blog.contactTitle }}</div>
              <div class="nz-blog-wx__desc">
                {{ t.blog.wechatLabel }} <code>ctkqiang</code> · {{ t.blog.emailLabel }}
                <a href="mailto:johnmelodymel@qq.com">johnmelodymel@qq.com</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
