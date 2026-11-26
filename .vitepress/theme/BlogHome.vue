<script setup lang="ts">
import { computed, inject } from 'vue'
import { withBase } from 'vitepress'
import { selectedCategoryKey } from './category'
import { data as posts } from './posts.data'

const selectedCategory = inject(selectedCategoryKey)!

const visiblePosts = computed(() => selectedCategory.value === null
  ? posts
  : posts.filter(post => post.category === selectedCategory.value))
</script>

<template>
  <section class="blog-home" aria-labelledby="home-title">
    <header class="intro">
      <h1 id="home-title">技术与独立开发笔记</h1>
      <p>记录项目里的问题、取舍与实践。</p>
    </header>

    <div class="feed-heading">
      <h2 aria-live="polite">{{ selectedCategory ?? '全部文章' }}</h2>
      <a :href="withBase('/posts/')">文章归档</a>
    </div>
    <ul id="home-posts" class="posts">
      <li v-for="post in visiblePosts" :key="post.url">
        <article>
          <p class="post-category">{{ post.category }}</p>
          <h3><a :href="withBase(post.url)">{{ post.title }}</a></h3>
          <p v-if="post.description" class="description">{{ post.description }}</p>
        </article>
      </li>
    </ul>
    <p v-if="!visiblePosts.length" class="description">暂无文章。</p>
  </section>
</template>

<style scoped>
.blog-home { max-width: 56rem; }
.posts { margin: 0; padding: 0; list-style: none; }

.intro { padding-bottom: clamp(2rem, 6vw, 3.5rem); }
.intro h1 {
  margin: 0 0 0.875rem;
  font-size: clamp(2rem, 4.5vw, 3.25rem);
  font-weight: 750;
  line-height: 1.18;
}
.intro p, .description { color: var(--vp-c-text-2); }
.intro p { font-size: 1.0625rem; }

.feed-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--vp-c-divider);
}
.feed-heading h2 { font-size: 1.25rem; font-weight: 700; }
.feed-heading a, .post-category { color: var(--vp-c-brand-1); font-size: 0.875rem; }
.posts li { padding: 1.25rem 0; border-bottom: 1px solid var(--vp-c-divider); }
.posts h3 { margin: 0.25rem 0; font-size: 1.25rem; font-weight: 650; line-height: 1.5; }
.posts a:hover, .feed-heading a:hover { text-decoration: underline; }

</style>
