<script setup lang="ts">
import { withBase } from 'vitepress'
import { onBeforeUnmount, onMounted, ref } from 'vue'

const sounds = [
  { id: '', name: '安静', icon: 'M3 9h4l5-4v14l-5-4H3zm13 1 5 5m0-5-5 5' },
  { id: 'stars', name: '星空音乐', icon: 'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z' },
  { id: 'rain', name: '雨天图书馆', icon: 'M5 15a5 5 0 1 1 4-9 6 6 0 0 1 11 5 3 3 0 0 1-1 6M8 16v4m4-6v7m4-5v4' },
  { id: 'sea', name: '清晨海岸', icon: 'M2 6q2.5-3 5 0t5 0 5 0 5 0M2 12q2.5-3 5 0t5 0 5 0 5 0M2 18q2.5-3 5 0t5 0 5 0 5 0' },
  { id: 'forest', name: '林间早晨', icon: 'M12 2l5 7h-2l5 7H4l5-7H7zm0 14v6' },
  { id: 'fire', name: '夜晚壁炉', icon: 'M12 22a7 7 0 0 1-6-11c0 5 5 5 4 0-1-4 2-7 4-9-1 6 5 8 5 13a7 7 0 0 1-7 7z' },
  { id: 'voyage', name: '远航船舱', icon: 'M12 2v15M12 3l8 10H4zm-9 14h18l-3 4H6z' },
  { id: 'cafe', name: '安静咖啡馆', icon: 'M3 8h14v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zm14 1h2a3 3 0 0 1 0 6h-2M7 2v3m5-3v3' },
]

const open = ref(false)
const selected = ref('')
const volume = ref(40)
const error = ref(false)
const audio = ref<HTMLAudioElement>()
const root = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
let playbackRequest = 0

async function play(id: string) {
  const player = audio.value
  if (!player || id === selected.value) return

  const request = ++playbackRequest
  error.value = false
  selected.value = id
  player.pause()
  if (!id) return

  player.src = withBase(`/music/amb-${id}.mp3`)
  player.volume = volume.value / 100
  try {
    await player.play()
  } catch {
    if (request !== playbackRequest) return
    selected.value = ''
    error.value = true
  }
}

function setVolume(event: Event) {
  volume.value = (event.target as HTMLInputElement).valueAsNumber
  if (audio.value) audio.value.volume = volume.value / 100
}

function closeOnOutsideClick(event: PointerEvent) {
  if (open.value && !root.value?.contains(event.target as Node)) open.value = false
}

onMounted(() => document.addEventListener('pointerdown', closeOnOutsideClick))
onBeforeUnmount(() => document.removeEventListener('pointerdown', closeOnOutsideClick))

function closeOnEscape(event: KeyboardEvent) {
  if (!open.value) return
  event.stopPropagation()
  open.value = false
  trigger.value?.focus()
}
</script>

<template>
  <div ref="root" class="ambient-sound" @keydown.esc="closeOnEscape">
    <button ref="trigger" type="button" class="ambient-trigger" aria-label="环境音" title="环境音"
      :aria-expanded="open" aria-controls="ambient-panel" :class="{ playing: selected }" @click="open = !open">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 14v-2a9 9 0 0 1 18 0v2M3 14a2 2 0 0 1 2-2h2v7H5a2 2 0 0 1-2-2zm18 0a2 2 0 0 0-2-2h-2v7h2a2 2 0 0 0 2-2z" />
      </svg>
    </button>
    <div v-show="open" id="ambient-panel" class="ambient-panel">
      <ul>
        <li v-for="sound in sounds" :key="sound.id">
          <button type="button" class="ambient-option" :aria-pressed="selected === sound.id" @click="play(sound.id)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="sound.icon" /></svg>
            {{ sound.name }}
            <svg v-if="selected === sound.id" class="ambient-check" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m5 12 4 4L19 6" />
            </svg>
          </button>
        </li>
      </ul>
      <label class="ambient-volume">
        音量
        <input type="range" min="0" max="100" :value="volume" @input="setVolume">
        <span aria-hidden="true">{{ volume }}</span>
      </label>
      <p v-if="error" role="status">播放失败，请重试。</p>
    </div>
    <audio ref="audio" preload="none" loop />
  </div>
</template>

<style scoped>
.ambient-sound { position: relative; order: 2; pointer-events: auto; }
svg {
  width: 1.25rem;
  height: 1.25rem;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ambient-trigger { display: grid; width: 2rem; height: 2rem; place-items: center; border-radius: 0.5rem; }
.ambient-trigger:hover, .ambient-trigger[aria-expanded='true'], .ambient-trigger.playing {
  background: var(--vp-c-default-soft);
  color: var(--vp-c-brand-1);
}
.ambient-panel {
  position: absolute;
  inset-block-start: calc(100% + 0.75rem);
  inset-inline-end: 0;
  z-index: 2;
  width: min(16rem, calc(100vw - 5rem));
  max-height: calc(100dvh - var(--vp-nav-height) - 1rem);
  overflow: auto;
  padding: 0.75rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.875rem;
  background: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-3);
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  line-height: 1.5;
}
.ambient-option {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
  min-height: 2.5rem;
  padding: 0 0.5rem;
  border-radius: 0.5rem;
  text-align: start;
}
.ambient-option:hover, .ambient-option:focus-visible { background: var(--vp-c-default-soft); }
.ambient-check { margin-inline-start: auto; }
.ambient-volume { display: flex; align-items: center; gap: 0.5rem; padding: 0.625rem 0.5rem 0; }
.ambient-volume input { width: 100%; min-width: 0; accent-color: var(--vp-c-brand-1); }
.ambient-volume span { min-width: 3ch; text-align: end; font-variant-numeric: tabular-nums; }
</style>
