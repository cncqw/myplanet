import { defineComponent, h, provide, ref } from 'vue'
import DefaultTheme from 'vitepress/theme'
import AmbientSound from './AmbientSound.vue'
import ArticleCover from './ArticleCover.vue'
import SiteSidebar from './SiteSidebar.vue'
import { selectedCategoryKey } from './category'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: defineComponent({
    setup() {
      provide(selectedCategoryKey, ref<string | null>(null))
      return () => h(DefaultTheme.Layout, null, {
        'layout-top': () => h(SiteSidebar),
        'nav-bar-content-after': () => h(AmbientSound),
        'nav-bar-title-before': () => h('svg', {
          class: 'site-logo',
          viewBox: '0 0 24 24',
          width: 22,
          height: 22,
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': 1.6,
          'aria-hidden': 'true',
        }, [
          h('circle', { cx: 12, cy: 12, r: 9 }),
          h('ellipse', { cx: 12, cy: 12, rx: 4, ry: 9 }),
          h('path', { d: 'M3 12h18' }),
        ]),
        'doc-before': () => h(ArticleCover),
      })
    },
  }),
}
