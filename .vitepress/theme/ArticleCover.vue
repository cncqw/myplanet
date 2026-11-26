<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { frontmatter, page } = useData()
const image = computed(() => {
  const path = page.value.relativePath
  const source = frontmatter.value.image
  if (!path.startsWith('posts/') || path === 'posts/index.md' || typeof source !== 'string') return ''

  const url = source.trim()
  return url ? withBase(url) : ''
})
</script>

<template>
  <img v-if="image" class="article-cover" :src="image" :alt="frontmatter.imageAlt ?? ''" decoding="async">
</template>

<style scoped>
.article-cover {
  display: block;
  width: 100%;
  height: auto;
  margin-bottom: 1.5rem;
  border-radius: 0.75rem;
}
</style>
