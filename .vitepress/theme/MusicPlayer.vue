<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

const container = ref<HTMLElement>()
const status = ref<'loading' | 'ready' | 'failed'>('loading')
let destroy: (() => void) | undefined
let disposed = false

onMounted(async () => {
  try {
    const [{ default: APlayer }] = await Promise.all([
      import('aplayer'),
      import('aplayer/dist/APlayer.min.css'),
    ])
    if (disposed || !container.value) return

    const player = new APlayer({
      container: container.value,
      autoplay: false,
      preload: 'none',
      loop: 'all',
      order: 'list',
      listFolded: false,
      theme: '#eee',
      audio: [
        {
          name: '这个世界会好吗',
          artist: 'Lizhi',
          cover: 'https://raw.githubusercontent.com/Ventuss-OvO/i-love-nanjing/refs/heads/master/Apple%20Lossless/2016%20-%20%E6%9D%8E%E5%BF%97%E5%8C%97%E4%BA%AC%E4%B8%8D%E6%8F%92%E7%94%B5%E7%8E%B0%E5%9C%BA%202016.5.29/%E6%9D%8E%E5%BF%97%E5%8C%97%E4%BA%AC%E4%B8%8D%E6%8F%92%E7%94%B5%E7%8E%B0%E5%9C%BA%202016.5.29.jpg',
          url: 'https://i-love-nanjing-records.ventuss.xyz/2016%20-%20%E6%9D%8E%E5%BF%97%E5%8C%97%E4%BA%AC%E4%B8%8D%E6%8F%92%E7%94%B5%E7%8E%B0%E5%9C%BA%202016.5.29/05%20%E8%BF%99%E4%B8%AA%E4%B8%96%E7%95%8C%E4%BC%9A%E5%A5%BD%E5%90%97%20(2016%20unplugged).m4a',
        },
      ],
    })
    destroy = () => player.destroy()
    status.value = 'ready'
  } catch {
    if (!disposed) status.value = 'failed'
  }
})

onBeforeUnmount(() => {
  disposed = true
  destroy?.()
})
</script>

<template>
  <div class="music-panel">
    <p v-if="status === 'loading'" role="status">正在加载播放器…</p>
    <p v-if="status === 'failed'" role="status">播放器加载失败，请刷新后重试。</p>
    <div ref="container"></div>
  </div>
</template>

<style scoped>
.music-panel { min-width: 0; }
.music-panel p { padding: 0.375rem; font-size: 0.875rem; }
.music-panel :deep(.aplayer) {
  margin: 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.375rem;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  box-shadow: none;
}
.music-panel :deep(.aplayer-author),
.music-panel :deep(.aplayer-time) { color: var(--vp-c-text-2); }
.music-panel :deep(.aplayer-list li) { border-color: var(--vp-c-divider); }
.music-panel :deep(.aplayer-list li:hover),
.music-panel :deep(.aplayer-list li.aplayer-list-light) { background: var(--vp-c-default-soft); }
.music-panel :deep(.aplayer .aplayer-info .aplayer-controller .aplayer-time .aplayer-icon path) {
  fill: var(--vp-c-text-2);
}
.music-panel :deep(.aplayer .aplayer-info .aplayer-controller .aplayer-time .aplayer-icon:hover path) {
  fill: var(--vp-c-text-1);
}
.music-panel :deep(.aplayer-info) { padding-right: 0.375rem; }
</style>
