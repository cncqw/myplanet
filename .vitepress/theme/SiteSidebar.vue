<script setup lang="ts">
import { useRoute, useRouter, withBase } from 'vitepress'
import { inject, ref } from 'vue'
import MusicPlayer from './MusicPlayer.vue'
import { selectedCategoryKey } from './category'
import { data as posts } from './posts.data'

const username = 'cncqw'
const avatar = 'https://avatars.githubusercontent.com/u/4907175?v=4&s=160'
const avatarFailed = ref(false)
const friendLinks = [
  { name: 'Google', url: 'https://google.com/' },
  { name: 'X', url: 'https://x.com/' },
]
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
        <img v-if="!avatarFailed" :src="avatar" alt="" width="88" height="88" @error="avatarFailed = true">
        <span v-else>{{ username.slice(0, 2).toUpperCase() }}</span>
      </div>
      <div class="profile-copy">
        <a class="username" :href="'https://github.com/' + username">{{ username }}</a>
        <p class="signature">Living in Heaven and on Earth.</p>
      </div>
    </section>

    <details class="sidebar-card" open>
      <summary aria-label="文章分类" title="文章分类">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 5h7l2 2h9v12H3z" />
        </svg>
        <span class="collapsed-title">文章分类</span>
      </summary>
      <nav class="categories" aria-label="分类">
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
    </details>

    <details class="sidebar-card" open>
      <summary aria-label="背景音乐" title="背景音乐">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 18V5l11-2v13M9 9l11-2" />
          <ellipse cx="6" cy="18" rx="3" ry="2" />
          <ellipse cx="17" cy="16" rx="3" ry="2" />
        </svg>
        <span class="collapsed-title">背景音乐</span>
      </summary>
      <MusicPlayer />
    </details>

    <details class="sidebar-card" open>
      <summary aria-label="友情链接" title="友情链接">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 14l4-4m-6 2-3 3a3 3 0 0 0 4 4l3-3m0-8 3-3a3 3 0 0 1 4 4l-3 3" />
        </svg>
        <span class="collapsed-title">友情链接</span>
      </summary>
      <ul v-if="friendLinks.length" class="friends">
        <li v-for="link in friendLinks" :key="link.url"><a :href="link.url">{{ link.name }}</a></li>
      </ul>
      <p v-else class="friends-empty">暂无友情链接</p>
    </details>
  </aside>
</template>

<style scoped>
.site-sidebar { display: grid; gap: 1rem; }
:global(.dark) .site-sidebar { --blog-card-bg: var(--vp-c-bg-soft); }
.sidebar-card {
  min-width: 0;
  padding: 1.125rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.75rem;
  background: var(--blog-card-bg, var(--vp-c-bg));
  color: var(--vp-c-text-1);
}
.sidebar-card summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 1.5rem;
  color: var(--vp-c-text-2);
  cursor: pointer;
  list-style: none;
}
.sidebar-card summary::-webkit-details-marker { display: none; }
.sidebar-card summary:hover { color: var(--vp-c-brand-1); }
.collapsed-title { flex: 1; margin-inline-start: 0.5rem; font-size: 0.875rem; }
.sidebar-card[open] > summary .collapsed-title { display: none; }
.sidebar-card[open] > summary { margin-bottom: 0.625rem; }
.sidebar-card[open] > summary::after {
  content: '';
  width: 0.45rem;
  height: 0.45rem;
  margin-inline-end: 0.25rem;
  border-top: 1.5px solid;
  border-left: 1.5px solid;
  transform: translateY(0.125rem) rotate(45deg);
}
.sidebar-card summary svg {
  display: block;
  width: 1.25rem;
  height: 1.25rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.sidebar-card a:hover { text-decoration: underline; }
.profile { display: flex; flex-direction: column; align-items: center; gap: 0.75rem; }
.avatar {
  display: grid;
  width: 5.5rem;
  height: 5.5rem;
  place-items: center;
  overflow: hidden;
  border-radius: 50%;
  background: var(--vp-c-default-soft);
  font-weight: 700;
}
.avatar img { width: 100%; height: 100%; object-fit: cover; }
.profile-copy { display: grid; gap: 0.25rem; text-align: center; }
.username { font-size: 1.125rem; font-weight: 700; }
.signature { color: var(--vp-c-text-2); font-size: 0.875rem; overflow-wrap: anywhere; }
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
.categories button:hover, .categories button[aria-pressed="true"] { background: var(--vp-c-default-soft); }
.categories button[aria-pressed="true"] { font-weight: 700; }
.category-count, .friends-empty { color: var(--vp-c-text-2); font-size: 0.875rem; }
.category-count { font-variant-numeric: tabular-nums; }
.friends a { text-decoration: underline; text-underline-offset: 0.2em; }
</style>
