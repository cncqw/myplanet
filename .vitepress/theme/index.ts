import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import Comments from './Comments.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, { 'doc-after': () => h(Comments) }),
}
