# myplanet

## 本地开发

使用 Node.js 22 和 npm。在项目根目录执行：

```sh
npm install
npm run dev
npm run build
npm run preview
```

将 Markdown 文章放在 `posts/` 下，首页和文章归档会自动列出这些文章。

## Cloudflare Pages

在 Workers & Pages 中创建 Pages 项目，导入 `cncqw/myplanet`，填写以下构建设置：

| 选项 | 值 |
| --- | --- |
| 生产分支 | `main`，或仓库现有默认分支 |
| 根目录 | 仓库根目录 |
| 构建命令 | `npm run build` |
| 构建输出目录 | `.vitepress/dist` |
| 构建环境变量 | `NODE_VERSION=22` |

部署完成后打开 Pages 分配的域名，访问首页及文章页，检查页面和导航是否正常。
