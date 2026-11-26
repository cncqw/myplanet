<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as posts } from './posts.data'

const username = 'cncqw'
const avatar = 'https://avatars.githubusercontent.com/u/4907175?v=4&s=160'
const avatarFailed = ref(false)
const selectedCategory = ref<string | null>(null)
const categoryCounts = new Map<string, number>()

for (const post of posts) {
  categoryCounts.set(post.category, (categoryCounts.get(post.category) ?? 0) + 1)
}

const categories = [
  { name: null, label: '全部文章', count: posts.length },
  ...Array.from(categoryCounts, ([name, count]) => ({ name, label: name, count })),
]

const visiblePosts = computed(() => selectedCategory.value === null
  ? posts
  : posts.filter(post => post.category === selectedCategory.value))
</script>

<template>
  <div class="blog-home">
    <aside class="sidebar" aria-label="作者与分类">
      <div class="profile">
        <div class="avatar" aria-hidden="true">
          <img v-if="!avatarFailed" :src="avatar" alt="" width="72" height="72" @error="avatarFailed = true">
          <span v-else>{{ username.slice(0, 2).toUpperCase() }}</span>
        </div>
        <a class="username" :href="'https://github.com/' + username">{{ username }}</a>
      </div>

      <nav class="categories" aria-labelledby="blog-categories">
        <h2 id="blog-categories">分类</h2>
        <ul>
          <li v-for="category in categories" :key="category.name ?? ''">
            <button type="button" :aria-pressed="selectedCategory === category.name"
              aria-controls="home-posts" @click="selectedCategory = category.name">
              <span>{{ category.label }}</span>
              <span class="category-count" aria-hidden="true">{{ category.count }}</span>
            </button>
          </li>
        </ul>
      </nav>
    </aside>

    <section class="feed" aria-labelledby="home-title">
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
  </div>
</template>

<style scoped>
.blog-home {
  display: grid;
  grid-template-columns: minmax(12rem, 15rem) minmax(0, 1fr);
  gap: clamp(2.5rem, 7vw, 6rem);
  max-width: 72rem;
  margin: 0 auto;
  padding: clamp(3rem, 8vw, 6rem) clamp(1.25rem, 5vw, 3rem) 5rem;
}

.sidebar {
  align-self: start;
  padding: 1.375rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 1rem;
  background: var(--vp-c-bg-soft);
}

.profile {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.avatar {
  display: grid;
  flex: 0 0 4.5rem;
  height: 4.5rem;
  place-items: center;
  overflow: hidden;
  border-radius: 50%;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 700;
}

.avatar img { width: 100%; height: 100%; object-fit: cover; }
.username { font-size: 1.125rem; font-weight: 700; }
.categories { margin-top: 1.125rem; }
.categories h2 { margin-bottom: 0.5rem; font-weight: 650; }
.categories ul, .posts { margin: 0; padding: 0; list-style: none; }

.categories button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  width: 100%;
  min-height: 2.625rem;
  margin-top: 0.125rem;
  padding: 0.375rem 0.625rem;
  border-radius: 0.5rem;
  text-align: left;
}

.categories button:hover { background: var(--vp-c-default-soft); }
.categories button[aria-pressed="true"] {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 650;
}
.category-count { font-size: 0.875rem; font-variant-numeric: tabular-nums; }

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
.posts a:hover, .feed-heading a:hover, .username:hover { text-decoration: underline; }

@media (max-width: 700px) {
  .blog-home { grid-template-columns: 1fr; gap: 2rem; padding-top: 1.5rem; }
  .categories ul { display: flex; flex-wrap: wrap; gap: 0.25rem; }
}
</style>
