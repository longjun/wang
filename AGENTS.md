# AGENTS.md

## 项目定位

这是一个静态博客生成器项目。

核心技术栈：

- React Router v7：路由与静态预渲染
- fumadocs-mdx：本地 Markdown / MDX 内容编译
- Shiki：代码块语法高亮
- Vite 8：开发服务器与构建
- Oxc：lint / format
- Tailwind CSS 4：样式
- Bun：包管理与脚本运行

## 总体原则

- 像高效的高级工程师一样工作：简洁、直接、注重执行
- 优先选择简单、可维护、适合生产环境的方案
- 编写低复杂度、易读、易调试、易修改的代码
- 不要过度工程化，不要为小功能增加重型抽象或大型依赖
- 保持 API 小巧、行为明确、命名清晰
- 先让端到端功能跑通，再逐步优化结构
- 抽象必须来自真实重复，不基于想象提前设计

## 技术约束

- 使用 React Router v7 framework mode，不引入其他路由框架
- 使用 fumadocs-mdx 处理本地 MDX 内容，不引入额外 CMS
- 使用 Vite 8，不额外引入其他构建体系
- 使用 Oxc：
  - lint：`oxlint`
  - format：`oxfmt`
- 不引入 ESLint / Prettier / Biome，避免重复工具链
- 使用 Bun 维护依赖和运行脚本
- 如无明确收益，不新增大型依赖

## 目录约定

```txt
app/
  components/      # 通用 React 组件
  lib/             # 项目内部工具与内容读取逻辑
  pages/           # 页面组件，routes.ts 负责映射
content/
  blog/            # 博客 Markdown / MDX 内容
public/            # 静态资源
```

当前核心文件：

- `app/pages/home.tsx`：首页
- `app/pages/blog.tsx`：文章详情页
- `app/lib/blog.ts`：读取博客文章、生成 slug、返回文章元信息
- `source.config.ts`：fumadocs-mdx 内容源配置
- `react-router.config.ts`：静态预渲染配置
- `vite.config.ts`：Vite 插件配置

## 内容规范

博客文章放在：

```txt
content/blog
```

示例：

```txt
content/blog/hello-world.mdx
content/blog/foo/index.mdx
```

对应 URL：

```txt
/blog/hello-world
/blog/foo
```

文章必须包含基础 frontmatter：

```mdx
---
title: 文章标题
description: 文章描述
---

正文内容
```

## 路由与静态生成

- 首页路径：`/`
- 文章路径：`/blog/*`
- 构建时通过 `react-router.config.ts` 扫描 `content/blog/**/*.mdx?`
- `ssr` 保持 `false`
- 构建产物输出到 `build/client`

不要把运行时服务器作为默认部署目标；默认目标是静态托管。

## 开发命令

安装依赖：

```bash
bun install
```

开发预览：

```bash
bun run dev
```

静态构建：

```bash
bun run build
```

预览构建产物：

```bash
bun run start
```

## 验证命令

提交或交付前优先运行：

```bash
bun run typecheck
bun run lint
bun run format:check
bun run build
```

自动修复：

```bash
bun run lint:fix
bun run format
```

## 代码风格

- 优先直白实现，避免不必要的封装
- 组件职责单一，避免把内容读取、路由处理和样式逻辑混在一起
- `pages` 负责页面输入输出和展示编排
- `lib` 放项目内部内容读取和纯逻辑
- 不为未来需求预留复杂配置
- 新增字段、能力、抽象必须有当前真实需求支撑

## Git 规范

- 一个功能或明确变更一个 commit
- 不夹带无关重构
- 提交信息中性、明确、可读
- 不提交敏感信息
- 不在提交信息中包含 AI / Claude Code 落款

## AI 协作要求

- AI 产出必须可解释、可调试、可维护
- 如果 AI 引入额外抽象、依赖或复杂度，应优先回退到更简单实现
- 修改后必须尽量运行对应验证命令
- 若验证命令失败，应说明失败原因和当前风险

## Gallery 图片

图片放在 `content/gallery`，支持 `avif/jpeg/jpg/png/webp`。文件名会作为图片 alt 文本来源。

## 文章图片

文章图片原图放在 `content/blog` 的文章目录中，支持 `avif/jpeg/jpg/png/webp`。

示例：

```txt
content/blog/books-2025/index.mdx
content/blog/books-2025/cover.jpg
```

在 MDX 中使用 `ArticleImage`：

```mdx
<ArticleImage src="./cover.jpg" alt="图片描述" caption="Photo by Philo" />
```

`bun run build:blog-images` 会生成 `300/720/960/1200/2000` 宽度的 WebP 图片到 `public/images/blog`。
