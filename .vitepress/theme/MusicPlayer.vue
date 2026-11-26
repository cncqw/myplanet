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
    <summary>音乐播放器</summary>
    <div class="music-panel">
      <p v-if="status === 'loading'" role="status">正在加载播放器…</p>
      <p v-if="status === 'failed'" role="status">播放器加载失败，请刷新后重试。</p>
      <div ref="container"></div>
    </div>
  </details>
</template>

<style scoped>
.music-player {
  position: fixed;
  z-index: 20;
  right: max(1rem, env(safe-area-inset-right));
  bottom: max(1rem, env(safe-area-inset-bottom));
  width: max-content;
  max-width: calc(100% - 2rem);
}

.music-player summary {
  display: list-item;
  width: max-content;
  min-height: 2.75rem;
  margin-left: auto;
  padding: 0.625rem 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 1.5rem;
  background: var(--vp-c-bg);
  box-shadow: 0 4px 16px rgb(0 0 0 / 10%);
  cursor: pointer;
  font-weight: 600;
}

.music-player summary:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.music-panel {
  position: absolute;
  right: 0;
  bottom: calc(100% + 0.5rem);
  width: min(22rem, calc(100vw - 2rem));
  padding: 0.5rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.75rem;
  background: var(--vp-c-bg);
  box-shadow: 0 8px 24px rgb(0 0 0 / 14%);
}

.music-panel p { padding: 0.5rem; }
.music-panel :deep(.aplayer) {
  margin: 0;
  border-radius: 0.375rem;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  box-shadow: none;
}
.music-panel :deep(.aplayer-author),
.music-panel :deep(.aplayer-time) { color: var(--vp-c-text-2); }
</style>
