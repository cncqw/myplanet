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
          'aria-hidden': 'true',
        }, [
          h('defs', [
            h('clipPath', { id: 'site-logo-ocean' }, [h('circle', { cx: 12, cy: 12, r: 9 })]),
            h('path', {
              id: 'site-logo-land',
              d: 'M2 6l4-3 5 2 1 3-3 1-1 3-3-1-3-3zm6 6 4 1 2 3-2 2-1 4-2-2v-4zm8-7 5-2 6 2 1 3-3 1-1 3-3-2-4 1-2-3zm1 6 4 1-1 4-2 3-2-4zm6 6 4-2 2 3-2 2-4-1z',
            }),
          ]),
          h('g', { 'clip-path': 'url(#site-logo-ocean)', fill: 'currentColor' }, [
            h('g', { class: 'site-logo-land' }, [
              h('use', { href: '#site-logo-land' }),
              h('use', { href: '#site-logo-land', x: 30 }),
            ]),
          ]),
          h('circle', { cx: 12, cy: 12, r: 9, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5 }),
        ]),
        'doc-before': () => h(ArticleCover),
      })
    },
  }),
}
