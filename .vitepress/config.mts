import { readFileSync } from 'node:fs'
import { defineConfig } from 'vitepress'

const articleIndex = new URL('../posts/index.md', import.meta.url)

export default defineConfig({
  lang: 'zh-CN',
  title: 'myplanet',
  description: '记录技术实践与独立开发',
  cleanUrls: true,
  lastUpdated: true,
  transformPageData(page) {
    if (!page.relativePath.startsWith('posts/') || page.relativePath === 'posts/index.md') return

    const archive = readFileSync(articleIndex, 'utf8')
    const articles = Array.from(
      archive.matchAll(/^- \[([^\]]+)\]\((\/posts\/[^\s)]+)\)\s*$/gm),
      ([, text, link]) => ({ text, link }),
    )
    const currentLink = '/' + page.relativePath.replace(/\.md$/, '')
    const index = articles.findIndex(article => article.link === currentLink)
    if (index === -1) return

    page.frontmatter.prev ??= articles[index - 1] ?? false
    page.frontmatter.next ??= articles[index + 1] ?? false
  },
  themeConfig: {
    nav: [{ text: '首页', link: '/' }, { text: '文章', link: '/posts/' }],
    socialLinks: [{ icon: 'github', link: 'https://github.com/cncqw/myplanet' }],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文章', buttonAriaLabel: '搜索文章' },
          modal: {
            noResultsText: '没有找到相关文章',
            resetButtonTitle: '清除搜索',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },
    outline: { label: '文章目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: { text: '最后更新' },
    returnToTopLabel: '返回顶部',
    darkModeSwitchLabel: '外观',
  },
})
