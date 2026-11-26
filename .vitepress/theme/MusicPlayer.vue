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
      loop: 'none',
      theme: '#487bc1',
      audio: [
        {
          name: '深蓝',
          artist: 'myplanet · 原创试听',
          url: 'https://music.163.com/song/media/outer/url?id=2130043.mp3',
          cover: 'https://p1.music.126.net/SA0TBtBTYdP3WCLXN_0smQ==/109951165580090356.jpg?param=130y130'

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
.music-panel :deep(.aplayer .aplayer-info .aplayer-controller .aplayer-time .aplayer-icon path) {
  fill: var(--vp-c-text-2);
}
.music-panel :deep(.aplayer .aplayer-info .aplayer-controller .aplayer-time .aplayer-icon:hover path) {
  fill: var(--vp-c-text-1);
}
.music-panel :deep(.aplayer-info) { padding-right: 0.375rem; }
</style>
