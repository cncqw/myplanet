<script setup lang="ts">
import { computed, inject, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import PostCalendar from './PostCalendar.vue'
import { selectedCategoryKey } from './category'
import { data as posts } from './posts.data'

const selectedCategory = inject(selectedCategoryKey)!
const sortedPosts = [...posts].sort((first, second) => second.date.localeCompare(first.date))
const batchSize = 20
const visibleCount = ref(batchSize)

const filteredPosts = computed(() => selectedCategory.value === null
  ? sortedPosts
  : sortedPosts.filter(post => post.category === selectedCategory.value))
const visiblePosts = computed(() => filteredPosts.value.slice(0, visibleCount.value))

watch(selectedCategory, () => { visibleCount.value = batchSize })
</script>

<template>
  <section class="blog-home" aria-labelledby="home-title">
    <header class="intro">
      <h1 id="home-title">活在天堂与人间</h1>
      <p>Living in Heaven and on Earth.</p>
    </header>

    <PostCalendar />

    <div class="feed-heading">
    </div>
    <ul id="home-posts" class="posts">
      <li v-for="post in visiblePosts" :key="post.url">
        <article>
          <div class="post-heading">
            <h3><a :href="withBase(post.url)">{{ post.title }}</a></h3>
            <time v-if="post.date" class="post-date" :datetime="post.date">{{ post.date }}</time>
          </div>
          <p v-if="post.description" class="description">{{ post.description }}</p>
          <p class="post-category">{{ post.category }}</p>
        </article>
      </li>
    </ul>
    <button
      v-if="visiblePosts.length < filteredPosts.length"
      class="load-more"
      type="button"
      aria-controls="home-posts"
      @click="visibleCount += batchSize"
    >
      加载更多
    </button>
    <p v-if="!visiblePosts.length" class="description">暂无文章。</p>
  </section>
</template>

<style scoped>
.blog-home { max-width: 48rem; margin-inline: auto; }

.posts { margin: 0; padding: 0; list-style: none; }
.load-more {
  display: block;
  margin: 1.5rem auto 0;
  padding: 0.5rem 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.625rem;
  font-size: 0.875rem;
}
.load-more:hover, .load-more:focus-visible {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.intro { padding-bottom: clamp(2rem, 6vw, 2.5rem); }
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
.feed-heading a { color: var(--vp-c-brand-1); font-size: 0.875rem; }
.post-category {
  display: inline-block;
  margin: 0.75rem 0 0;
  padding: 0.125rem 0.5rem;
  border-radius: 999px;
  background-color: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1rem;
}
.posts li { padding: 1.25rem 0; border-bottom: 1px solid var(--vp-c-divider); }
.post-heading { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.25rem 1rem; }
.post-date { margin-inline-start: auto; color: var(--vp-c-text-2); font-size: 0.875rem; white-space: nowrap; }
.posts h3 { flex: 1 1 12rem; min-width: 0; margin: 0; font-size: 1.25rem; font-weight: 650; line-height: 1.5; overflow-wrap: anywhere; }
.posts .description { margin-top: 0.5rem; font-size: 0.875rem; line-height: 1.65; }
.posts a:hover, .feed-heading a:hover { text-decoration: underline; }

</style>
