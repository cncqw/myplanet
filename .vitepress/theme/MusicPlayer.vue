<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { withBase } from 'vitepress'

const container = ref<HTMLElement>()
const status = ref<'idle' | 'loading' | 'ready' | 'failed'>('idle')
let destroy: (() => void) | undefined
let disposed = false

async function initialize(event: Event) {
  if (!(event.currentTarget as HTMLDetailsElement).open || status.value !== 'idle') return

  status.value = 'loading'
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
          name: '星间漫步',
          artist: 'myplanet · 原创试听',
          url: withBase('/music/planet-walk.wav'),
        },
      ],
    })
    destroy = () => player.destroy()
    status.value = 'ready'
  } catch {
    if (!disposed) status.value = 'failed'
  }
}

onBeforeUnmount(() => {
  disposed = true
  destroy?.()
})
</script>

<template>
  <details class="music-player" @toggle="initialize">
    <summary>播放控件</summary>
    <div class="music-panel">
      <p v-if="status === 'loading'" role="status">正在加载播放器…</p>
      <p v-if="status === 'failed'" role="status">播放器加载失败，请刷新后重试。</p>
      <div ref="container"></div>
    </div>
  </details>
</template>

<style scoped>
.music-player { min-width: 0; }
.music-player summary {
  display: list-item;
  min-height: 2.5rem;
  padding: 0.375rem 0.625rem;
  border-radius: 0.375rem;
  background: #f5f5f5;
  cursor: pointer;
}
.music-player summary:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
.music-panel { margin-top: 0.5rem; }
.music-panel p { padding: 0.375rem; font-size: 0.875rem; }
.music-panel :deep(.aplayer) {
  margin: 0;
  border: 1px solid #e5e5e5;
  border-radius: 0.375rem;
  background: #fff;
  color: #181818;
  box-shadow: none;
}
.music-panel :deep(.aplayer-author),
.music-panel :deep(.aplayer-time) { color: #505050; }
.music-panel :deep(.aplayer-info) { padding-right: 0.375rem; }
</style>
