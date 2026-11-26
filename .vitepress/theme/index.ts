import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import MusicPlayer from './MusicPlayer.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'layout-bottom': () => h(MusicPlayer),
  }),
}
