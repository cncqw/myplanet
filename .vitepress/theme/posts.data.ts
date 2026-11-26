import { createContentLoader } from 'vitepress'

interface Post {
  url: string
  title: string
  category: string
  description: string
}

declare const data: Post[]
export { data }

export default createContentLoader('posts/*.md', {
  includeSrc: true,
  transform(pages): Post[] {
    return pages
      .filter(({ url }) => url !== '/posts/')
      .map(({ url, frontmatter, src }) => ({
        url,
        title: frontmatter.title || src?.match(/^#\s+(.+)$/m)?.[1] || url,
        category: frontmatter.category || '未分类',
        description: frontmatter.description || '',
      }))
      .sort((first, second) => Number(first.category === '站务') - Number(second.category === '站务'))
  },
})
