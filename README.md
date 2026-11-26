# myplanet

## 本地开发

使用 Node.js 22 和 npm。在项目根目录执行：

```sh
npm install
npm run dev
npm run build
npm run preview
```

文章放在 `posts/`，并在 `posts/index.md` 添加链接。文章 frontmatter 中设置 `comments: true` 可开启评论。

## Artalk

复制 `.env.example` 为 `.env.local`，填写 `VITE_ARTALK_SERVER`（Artalk 服务的 HTTPS 地址）和 `VITE_ARTALK_SITE`（与 Artalk 后台站点名称一致，默认为 `myplanet`）。在 Artalk 后台为该站点配置博客的正式访问域名。部署时在 Pages 项目中配置同名构建环境变量，保存后重新构建。Cloudflare Pages 托管博客静态文件，Artalk 需要单独运行的后端。

## Cloudflare Pages

在 Workers & Pages 中创建 Pages 项目，导入 `cncqw/myplanet`，填写以下构建设置：

| 选项 | 值 |
| --- | --- |
| 生产分支 | `main`，或仓库现有默认分支 |
| 根目录 | 仓库根目录 |
| 构建命令 | `npm run build` |
| 构建输出目录 | `.vitepress/dist` |
| 构建环境变量 | `NODE_VERSION=22` |

部署完成后打开 Pages 分配的域名，访问首页及文章页，检查评论是否能加载。
