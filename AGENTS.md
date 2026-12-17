# AGENTS.md — Starlight 四合一站点日常内容与工程协作规范

## 1. 项目概览与架构约定
- **基础框架与技术栈**：基于 **Astro Starlight** (`withastro/starlight`) 定制的个人站点，融合文档/知识库阅读体验与个人作品归档，使用 Astro、TypeScript、MDX 与静态全文检索。
- **核心频道与内容集合**：
  - `projects` (`src/content/projects/` & `src/pages/projects/`): 编程作品集（轻量项目可含 MDX 演示；重型 Next.js/全栈应用仅在主站录入卡片、技术栈与外部 `demoUrl` 跳转链接）。
  - `notes` (`src/content/notes/` & `src/pages/notes/`): 技术笔记与知识沉淀（保留高可读性排版、代码块复制、KaTeX 数学公式与文章目录 TOC，并注意与 Starlight 默认文档路由/侧边栏保持清晰边界）。
  - `gallery` (`src/content/gallery/` & `src/pages/gallery/`): 视觉画廊（支持本地图片与外部图床 HTTPS 直链双模式，配合响应式瀑布流与灯箱预览）。
- **视觉与交互约束**：沿用 Starlight 原生的亮暗色切换、高可读排版与克制交互风格；明确区分自定义页面与 Starlight 默认文档体系的职责边界，避免样式冲突或残留多余的默认示例页面与悬空链接。

---

## 2. 日常内容录入规范（AI 必须严格遵守）

### 通用规则
1. **文件命名**：统一使用小写英文短横线命名法（`kebab-case`），例如 `2026-12-starlight-knowledge-notes.mdx` 或 `realtime-collab-canvas.mdx`。
2. **日期格式**：统一使用 ISO 日期格式 `YYYY-MM-DD`。
3. **草稿保护**：未完成或用户明确要求先存草稿的内容，必须设置 `draft: true`；正式发布设为 `draft: false`。首页预览、列表、搜索索引与 RSS 默认过滤掉 `draft: true` 条目。
4. **子路径兼容**：站内跳转链接、标签链接、检索资源与静态图片引用必须兼容 `import.meta.env.BASE_URL` 路径辅助函数，避免配置 GitHub Pages 子路径（`base: '/repo-name'`）时出现 404。

### A. 录入编程作品 (`src/content/projects/*.mdx`)
当用户提供项目介绍、代码仓库或在线 Demo 链接时，按以下 Frontmatter 模板生成：
```yaml
---
title: "项目名称"
summary: "一句话清晰说明项目解决的问题与核心亮点（控制在 80 字以内）"
date: 2026-12-16
tags: ["Next.js", "TypeScript", "Tailwind CSS"]
featured: true # 是否置顶展示在首页精选作品区（首页建议保持 3~4 个）
draft: false
cover: "./cover.png" # 可选；重型独立部署项目可只填 demoUrl 与 repoUrl
repoUrl: "https://github.com/username/repo" # 可选
demoUrl: "https://demo.example.com" # 可选；重型独立应用填外部部署直链
---
```

* **正文结构建议**：项目定位与痛点 → 技术选型与架构（含独立部署说明） → 核心实现亮点 → 后续迭代计划。

### B. 撰写与排版技术笔记 (`src/content/notes/*.mdx`)
当用户提供零散笔记、对话记录或技术总结并要求整理成文章时，按以下 Frontmatter 模板生成：
```yaml
---
title: "文章标题"
summary: "提炼核心结论与适用场景的摘要（用于列表卡片、归档与检索）"
date: 2026-12-16
category: "前端工程" # 如：前端工程 / 架构设计 / 性能与构建 / 工具链
tags: ["Astro", "Starlight"]
draft: false
# readingTime: 5 # 可选；默认不填，由构建工具按正文中英文字数自动估算
---
```

* **排版规范**：
* 使用清晰的二级（`##`）、三级（`###`）标题层级，便于目录生成与阅读跳转。
* 所有代码块必须标注语言类型（如 `ts`、`bash`、`yaml`、`astro`）。
* 行内公式使用 `$...$`，独立公式块使用 `$$...$$`，保证 KaTeX 正常渲染。

### C. 添加画廊作品 (`src/content/gallery/*.md`)
当用户提供摄影作品、UI 设计稿或插画信息时，按以下 Frontmatter 模板生成：
```yaml
---
title: "作品标题"
description: "简短的创作背景、构图思路或设计说明"
date: 2026-12-16
category: "摄影" # 如：摄影 / UI 设计 / 插画 / 3D 渲染
image: "../../assets/gallery/sample.jpg" # 本地图片放 src/assets/gallery/；大图集可填 https://... 图床直链
exif: "Sony A7C2 · 35mm f/1.8 · ISO 100" # 可选；设计类作品可填工具栈如 "Figma · Blender"
draft: false
---
```

* **图片体积红线**：若存入本地 `src/assets/gallery/`，单张图片建议控制在 3MB 以内；超大图或大批量原图优先提醒用户上传至外部图床并填写 HTTPS 直链，避免撑爆 GitHub 仓库或拖慢构建。

---

## 3. 代码修改与发布前自检规则
1. **最小改动原则**：日常新增文章、作品或画廊条目时，只创建或修改对应的内容文件与图片资源，不随意改动 `astro.config.mjs`、自定义布局或 CI 工作流脚本。
2. **变更后验证**：任何涉及 Schema、路由、组件、检索索引、RSS 或配置的修改完成后，必须执行 `npx astro check` 与 `npm run build` 确认零类型错误、构建通过且检索索引正常生成后再总结变更。
