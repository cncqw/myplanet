import { defineComponent, h, provide, ref } from 'vue'
import DefaultTheme from 'vitepress/theme'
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
        'doc-before': () => h(ArticleCover),
      })
    },
  }),
}
