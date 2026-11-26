<script setup lang="ts">
import { ref, watch } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'

const { frontmatter, page, isDark, title } = useData()
const route = useRoute()
const element = ref<HTMLElement>()
const failed = ref(false)
const server = import.meta.env.VITE_ARTALK_SERVER?.trim()
const site = import.meta.env.VITE_ARTALK_SITE?.trim() || 'myplanet'

if (!import.meta.env.SSR) {
  watch([element, () => route.path, () => page.value.relativePath, title, isDark],
    async ([target, , relativePath, pageTitle, darkMode], _, onCleanup) => {
      if (!target || !server) return

      let dispose: (() => void) | undefined
      let cancelled = false
      onCleanup(() => {
        cancelled = true
        dispose?.()
      })

      failed.value = false
      try {
        const [{ default: Artalk }] = await Promise.all([
          import('artalk'),
          import('artalk/Artalk.css'),
        ])
        if (cancelled) return

        const canonicalPath = relativePath.replace(/\.md$/, '').replace(/(^|\/)index$/, '$1')
        const pageKey = withBase('/' + canonicalPath)
        const comments = Artalk.init({
          el: target, server, site, pageKey, pageTitle, darkMode, locale: 'zh-CN',
        })
        dispose = () => comments.destroy()
      } catch {
        if (!cancelled) failed.value = true
      }
    }, { flush: 'post' })
}
</script>

<template>
  <section v-if="server && frontmatter.comments === true" class="blog-comments" aria-label="评论">
    <h2>评论</h2>
    <div ref="element"></div>
    <p v-if="failed" role="status">评论加载失败，请刷新页面后重试。</p>
  </section>
</template>
