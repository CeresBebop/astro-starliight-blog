// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

/* -------------------------------------------------------------------------- */
/* 占位变量区：部署前请按需修改                                             */
/* -------------------------------------------------------------------------- */
/** @type {string} 站点完整地址（不要带 base 路径）。GitHub Pages 示例：https://<用户名>.github.io */
const SITE_URL = 'https://CeresBebop.github.io';
/** @type {string} 仓库子路径。根域名部署请改成 ''；项目仓库部署填 '/仓库名' */
const BASE_PATH = '/astro-starliight-blog';
/** @type {string} 站点标题 */
const SITE_TITLE = 'Yu 的个人站点';
/** @type {string} 站点描述 */
const SITE_DESCRIPTION = '个人主页 · 编程作品 · 技术笔记 · 视觉画廊';
/** @type {string} GitHub 主页（占位，换成你的地址） */
const GITHUB_URL = 'https://github.com/CeresYU-dev';

// RSS 链接需要跟随 base：本地根路径为 /rss.xml，子路径为 /astro-starliight-blog/rss.xml
const RSS_HREF = `${BASE_PATH.replace(/\/$/, '')}/rss.xml`;

// https://astro.build/config
export default defineConfig({
	site: SITE_URL,
	base: BASE_PATH,
	markdown: {
		// KaTeX 数学公式支持（notes 集合的 MDX 也可以直接使用 $...$ / $$...$$）
		processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
	},
	integrations: [
		starlight({
			title: SITE_TITLE,
			description: SITE_DESCRIPTION,
			// TODO 自定义 Logo：把下面注释打开并放进 src/assets/logo.svg
			// logo: { src: './src/assets/logo.svg', replacesTitle: true },
			social: [
				{ icon: 'github', label: 'GitHub', href: GITHUB_URL },
				{ icon: 'rss', label: 'RSS', href: RSS_HREF },
			],
			customCss: [
				'./src/styles/global.css',
				'katex/dist/katex.min.css',
			],
			// TODO 自定义组件覆盖入口：Head / Header 可在此按同格式替换（见 README）
			components: {
				Footer: './src/components/SiteFooter.astro',
			},
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
			expressiveCode: { themes: ['github-light', 'github-dark'] },
			pagefind: true,
			head: [
				{ tag: 'link', attrs: { rel: 'alternate', type: 'application/rss+xml', title: `${SITE_TITLE} RSS`, href: RSS_HREF } },
				{ tag: 'meta', attrs: { name: 'description', content: SITE_DESCRIPTION } },
			],
			// 手机端只保留 4 个短标签，避免换行挤压；定义在 sidebar 中的 link 同样出现在移动端菜单
			sidebar: [
				{ label: '🏠 Home', link: '/' },
				{ label: '🧩 Projects', link: '/projects/' },
				{ label: '📝 Notes', link: '/notes/' },
				{ label: '🖼 Gallery', link: '/gallery/' },
			],
		}),
	],
});
