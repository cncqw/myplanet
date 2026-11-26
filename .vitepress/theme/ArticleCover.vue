<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { frontmatter, page } = useData()
const isArticle = computed(() => page.value.relativePath.startsWith('posts/') && page.value.relativePath !== 'posts/index.md')
const image = computed(() => {
  const source = frontmatter.value.image
  if (!isArticle.value || typeof source !== 'string') return ''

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
