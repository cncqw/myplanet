import { defineConfig } from 'vitepress'
import { postDate } from './theme/post-date'
import { createPostLoader } from './theme/post-loader'

let postLoader: ReturnType<typeof createPostLoader> | undefined

function navIcon(label: string, path: string) {
  return `<span class="site-nav-icon" title="${label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg><span class="site-nav-label">${label}</span></span>`
}

export default defineConfig({
  lang: 'zh-CN',
  title: '你球',
  description: '活在天堂与人间',
  cleanUrls: true,
  head: [
    ['link', {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=LXGW+WenKai+TC:wght@700&display=swap&text=%E4%BD%A0%E7%90%83',
    }],
  ],
  lastUpdated: true,
  markdown: {
    config(md) {
      md.core.ruler.push('article_metadata', ({ env, tokens, Token }) => {
        const path = env.relativePath
        if (!path?.startsWith('posts/') || path === 'posts/index.md') return

        const title = tokens.findIndex(token => token.type === 'heading_open' && token.tag === 'h1' && token.level === 0)
        const body = tokens
          .filter((token, index) => token.type === 'inline' && (title === -1 || index !== title + 1))
          .flatMap(token => token.children ?? [])
          .filter(token => token.type === 'text' || token.type === 'code_inline')
          .map(token => token.content)
          .join(' ')
        const words = body.match(/\p{Script=Han}|(?:(?!\p{Script=Han})[\p{L}\p{M}\p{N}])+/gu)?.length ?? 0
        const minutes = Math.max(1, Math.ceil(words / 300))
        const date = postDate(env.frontmatter?.date)
        const metadata = new Token('html_block', '', 0)
        metadata.content = `<p class="article-meta">${date ? `<time datetime="${date}">${date}</time> · ` : ''}${words} 字 · 约 ${minutes} 分钟</p>\n`
        tokens.splice(title === -1 ? 0 : title + 3, 0, metadata)
      })
    },
  },
  async transformPageData(page) {
    if (!page.relativePath.startsWith('posts/') || page.relativePath === 'posts/index.md') return

    const articles = (await (postLoader ??= createPostLoader()).load())
      .map(post => ({ text: post.title, link: post.url }))
    const currentLink = '/' + page.relativePath.replace(/\.md$/, '')
    const index = articles.findIndex(article => article.link === currentLink)
    if (index === -1) return

    page.frontmatter.prev ??= articles[index - 1] ?? false
    page.frontmatter.next ??= articles[index + 1] ?? false
  },
  themeConfig: {
    nav: [
      { text: navIcon('首页', 'M3 10l9-7 9 7M5 9v11h5v-6h4v6h5V9'), link: '/' },
      { text: navIcon('文章', 'M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6'), link: '/posts/' },
      { text: navIcon('关于', 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM12 11v6m0-10h.01'), link: '/posts/hello-myplanet' },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/', ariaLabel: 'GitHub' }],
    footer: {
      message: '宇宙是一个假象',
      copyright: '© 2026 你球',
    },
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            tokenize(text) {
              return Array.from(new Intl.Segmenter('zh-CN', { granularity: 'word' }).segment(text))
                .filter(part => part.isWordLike)
                .map(part => part.segment)
            },
          },
        },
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
