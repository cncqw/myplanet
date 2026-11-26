<script setup lang="ts">
import { useRoute, useRouter, withBase } from 'vitepress'
import { inject, ref } from 'vue'
import MusicPlayer from './MusicPlayer.vue'
import { selectedCategoryKey } from './category'
import { data as posts } from './posts.data'

const username = 'cncqw'
const avatar = 'https://avatars.githubusercontent.com/u/4907175?v=4&s=160'
const avatarFailed = ref(false)
const friendLinks: { name: string; url: string }[] = []
const route = useRoute()
const router = useRouter()
const home = withBase('/')
const selectedCategory = inject(selectedCategoryKey)!
const categoryCounts = new Map<string, number>()

for (const post of posts) {
  categoryCounts.set(post.category, (categoryCounts.get(post.category) ?? 0) + 1)
}

const categories = [
  { name: null, label: '全部文章', count: posts.length },
  ...Array.from(categoryCounts, ([name, count]) => ({ name, label: name, count })),
]

function selectCategory(category: string | null) {
  selectedCategory.value = category
  if (route.path !== home) void router.go(home)
}
</script>

<template>
  <aside class="site-sidebar" aria-label="博客侧栏">
    <section class="sidebar-card profile" aria-label="作者">
      <div class="avatar" aria-hidden="true">
        <img v-if="!avatarFailed" :src="avatar" alt="" width="64" height="64" @error="avatarFailed = true">
        <span v-else>{{ username.slice(0, 2).toUpperCase() }}</span>
      </div>
      <a class="username" :href="'https://github.com/' + username">{{ username }}</a>
    </section>

    <nav class="sidebar-card categories" aria-labelledby="blog-categories">
      <h2 id="blog-categories">分类</h2>
      <ul>
        <li v-for="category in categories" :key="category.name ?? ''">
          <button type="button" :aria-pressed="route.path === home && selectedCategory === category.name"
            @click="selectCategory(category.name)">
            <span>{{ category.label }}</span>
            <span class="category-count">{{ category.count }}</span>
          </button>
        </li>
      </ul>
    </nav>

    <section class="sidebar-card" aria-labelledby="blog-music">
      <h2 id="blog-music">背景音乐</h2>
      <MusicPlayer />
    </section>

    <section class="sidebar-card" aria-labelledby="blog-friends">
      <h2 id="blog-friends">友情链接</h2>
      <ul v-if="friendLinks.length" class="friends">
        <li v-for="link in friendLinks" :key="link.url"><a :href="link.url">{{ link.name }}</a></li>
      </ul>
      <p v-else class="friends-empty">暂无友情链接</p>
    </section>
  </aside>
</template>

<style scoped>
.site-sidebar { display: grid; gap: 1rem; }
.sidebar-card {
  min-width: 0;
  padding: 1.125rem;
  border: 1px solid #e5e5e5;
  border-radius: 0.75rem;
  background: #fff;
  color: #181818;
}
.sidebar-card h2 { margin-bottom: 0.625rem; font-weight: 700; }
.sidebar-card a:hover { text-decoration: underline; }
.profile { display: flex; align-items: center; gap: 0.875rem; }
.avatar {
  display: grid;
  flex: 0 0 4rem;
  height: 4rem;
  place-items: center;
  overflow: hidden;
  border-radius: 50%;
  background: #f0f0f0;
  font-weight: 700;
}
.avatar img { width: 100%; height: 100%; object-fit: cover; }
.username { font-size: 1.125rem; font-weight: 700; }
.categories ul, .friends { margin: 0; padding: 0; list-style: none; }
.categories button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  width: 100%;
  min-height: 2.5rem;
  padding: 0.375rem 0.625rem;
  border-radius: 0.375rem;
  text-align: left;
}
.categories button:hover, .categories button[aria-pressed="true"] { background: #f1f1f1; }
.categories button[aria-pressed="true"] { font-weight: 700; }
.category-count, .friends-empty { color: #505050; font-size: 0.875rem; }
.category-count { font-variant-numeric: tabular-nums; }
.friends a { text-decoration: underline; text-underline-offset: 0.2em; }
</style>
