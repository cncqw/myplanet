---
title: 文章
---
<script setup>
import { withBase } from 'vitepress'
import { data as posts } from '../.vitepress/theme/posts.data'
</script>

# 文章

<ul v-if="posts.length">
  <li v-for="post in posts" :key="post.url">
    <a :href="withBase(post.url)">{{ post.title }}</a>
    <template v-if="post.date"> · <time :datetime="post.date">{{ post.date }}</time></template>
  </li>
</ul>
<p v-else>暂无文章。</p>
