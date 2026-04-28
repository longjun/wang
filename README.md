# Longjun.Wang

一个静态博客生成器最小实现：React Router v7 + fumadocs-mdx + Vite 8 + Oxc。

## 技术栈

- React Router v7：路由与静态预渲染
- fumadocs-mdx：本地 Markdown / MDX 内容编译
- Shiki：代码块语法高亮
- Vite 8：开发服务器与构建
- Oxc：`oxlint` 做 lint，`oxfmt` 做 format
- Tailwind CSS 4：基础样式

## 内容目录

文章放在 `content/blog`：

```txt
content/blog/
  hello-world.mdx
```

文章 frontmatter：

```mdx
---
title: 文章标题
description: 文章描述
---

正文内容
```

文件路径会生成 URL：

- `content/blog/hello-world.mdx` -> `/blog/hello-world`
- `content/blog/foo/index.mdx` -> `/blog/foo`

## 开发

```bash
bun install
bun run dev
```

## 验证

```bash
bun run typecheck
bun run lint
bun run format:check
bun run build
```

## 格式化和修复

```bash
bun run lint:fix
bun run format
```

## 静态构建

```bash
bun run build
```

静态产物输出到 `build/client`。

## Gallery 图片

图片放在 `content/gallery`，支持 `avif/jpeg/jpg/png/webp`。文件名会作为图片 alt 文本来源。

## 文章图片

文章图片原图放在 `content/blog` 的文章目录中，例如：

```txt
content/blog/books-2025/index.mdx
content/blog/books-2025/cover.jpg
```

在 MDX 中使用：

```mdx
<ArticleImage
  src="./cover.jpg"
  alt="分享 12 本好书：2025 年读过的高分书单"
  caption="Photo by Philo"
/>
```

`src` 推荐使用相对路径，也可以继续使用 `/images/blog/books-2025/cover.jpg` 这种绝对路径。

构建或开发启动时会自动生成：

```txt
public/images/blog/books-2025/cover-w300.webp
public/images/blog/books-2025/cover-w720.webp
public/images/blog/books-2025/cover-w960.webp
public/images/blog/books-2025/cover-w1200.webp
public/images/blog/books-2025/cover-w2000.webp
```
