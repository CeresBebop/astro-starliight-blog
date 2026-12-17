# Astro Starlight 四合一站点

基于 [Astro Starlight](https://starlight.astro.build/) 的个人站点：保留 Starlight 原生排版、亮暗色切换、侧边栏与 Pagefind 搜索，同时提供四个频道：

- **Home**：Hero + 精选作品 + 最新笔记 + 画廊预览
- **Projects**：技术栈筛选、MDX 详情、外部 Demo / GitHub 快捷入口
- **Notes**：分类与标签归档、KaTeX 公式、TOC、阅读时长估算
- **Gallery**：响应式瀑布流 + 零冲突灯箱（键盘 ← / → / ESC）

## 快速开始

```bash
npm install
npm run dev          # http://localhost:4321/astro-starliight-blog/
npm run check        # npx astro check
npm run build        # 产物在 dist/
npm run preview      # 预览静态构建（含 Pagefind 索引）
```

> 因为 `astro.config.mjs` 中配置了 `base: '/astro-starliight-blog'`，本地开发也要带上这个子路径访问。

## 部署到 GitHub Pages

1. 在 `astro.config.mjs` 顶部占位变量区修改 `SITE_URL`、`BASE_PATH`、`SITE_TITLE`、`GITHUB_URL`。
2. 仓库 Settings → Pages → Source 选择 **GitHub Actions**。
3. 推送到 `main` 分支即可触发 `.github/workflows/deploy.yml`。
4. 若部署在用户名根域（`username.github.io`），把 `BASE_PATH` 改为 `''`。

Starlight 内部已集成 `@astrojs/sitemap`，构建会产出 `sitemap-index.xml`；RSS 位于 `/rss.xml`，收录 `notes` 与 `projects` 并自动过滤草稿。

## 目录结构

```
.
├── astro.config.mjs              # 站点占位变量、4 频道侧边栏、KaTeX、组件覆盖
├── src/
│   ├── content.config.ts         # docs / projects / notes / gallery 四个集合
│   ├── components/               # 卡片、媒体、标签、自定义 Footer
│   ├── layouts/ChannelLayout.astro
│   ├── lib/
│   │   ├── paths.ts              # withBase()，全站子路径兼容
│   │   └── content.ts            # 草稿过滤、排序、阅读时长
│   ├── pages/
│   │   ├── index.astro
│   │   ├── projects/{index,[...slug]}.astro
│   │   ├── notes/{index,[...slug]}.astro
│   │   ├── gallery/index.astro
│   │   └── rss.xml.ts
│   ├── content/{projects,notes,gallery}/
│   ├── assets/gallery/           # 本地占位图（Astro 自动优化）
│   └── styles/global.css
├── scripts/new-content.mjs       # 快速生成带标准 frontmatter 的内容文件
└── .github/workflows/deploy.yml
```

## 内容录入

详见根目录 [`AGENTS.md`](./AGENTS.md)。快捷命令：

```bash
node scripts/new-content.mjs projects my-new-project
node scripts/new-content.mjs notes my-new-note
node scripts/new-content.mjs gallery my-new-photo
```

新建文件默认是 `draft: true`，发布前记得改为 `false`。画廊图片支持本地相对路径（≤ 3MB，走 Astro `image()` 优化）与外部 HTTPS 图床直链。

## 搜索说明

- `npm run dev`：Starlight 使用 Pagefind 索引的即时搜索，新增内容后刷新页面即可。
- `npm run build && npm run preview`：从 `dist/` 提供完整静态索引，行为与线上一致；这是验证检索的最终方式。
- 自定义页面通过 `StarlightPage` 渲染，因此同样会被 Pagefind 索引；草稿页面不会被构建出来，也就不会进入索引。

## 技术栈

Astro 7 · Astro Starlight 0.43 · TypeScript · Expressive Code · KaTeX · Pagefind · @astrojs/rss · Sharp
