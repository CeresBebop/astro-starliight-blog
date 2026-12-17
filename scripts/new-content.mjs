#!/usr/bin/env node
/**
 * 轻量内容脚手架：node scripts/new-content.mjs <projects|notes|gallery> <slug>
 * 例：node scripts/new-content.mjs notes my-new-note
 */
import { mkdir, writeFile, access } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const [kind, slug] = process.argv.slice(2);

if (!['projects', 'notes', 'gallery'].includes(kind) || !slug) {
	console.error('用法: node scripts/new-content.mjs <projects|notes|gallery> <slug>');
	process.exit(1);
}

if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
	console.error('slug 只能使用小写字母、数字与短横线（kebab-case）。');
	process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const ext = kind === 'gallery' ? 'md' : 'mdx';
const target = join(root, 'src', 'content', kind, `${slug}.${ext}`);

try {
	await access(target);
	console.error(`文件已存在：${target}`);
	process.exit(1);
} catch {
	// 目标不存在，继续创建
}

const templates = {
	projects: [
		'---',
		'title: "项目名称"',
		'summary: "一句话说明项目解决的问题与核心亮点"',
		`date: ${today}`,
		'tags: ["TypeScript"]',
		'featured: false',
		'draft: true',
		'# cover: "./cover.png"',
		'# demoUrl: "https://demo.example.com"',
		'# repoUrl: "https://github.com/username/repo"',
		'---',
		'',
		'## 项目定位',
		'',
		'## 技术选型与架构',
		'',
		'## 核心实现亮点',
		'',
		'## 后续迭代',
		'',
	].join('\n'),
	notes: [
		'---',
		'title: "文章标题"',
		'summary: "提炼核心结论与适用场景的摘要"',
		`date: ${today}`,
		'category: "前端工程"',
		'tags: ["Astro"]',
		'draft: true',
		'# readingTime: 5',
		'---',
		'',
		'## 背景',
		'',
		'## 实现要点',
		'',
		'```ts',
		'// 代码示例',
		'```',
		'',
		'## 小结',
		'',
	].join('\n'),
	gallery: [
		'---',
		'title: "作品标题"',
		'description: "简短的创作背景、构图思路或设计说明"',
		`date: ${today}`,
		'category: "摄影"',
		'image: "../../assets/gallery/sample.png"',
		'exif: "设备 · 参数"',
		'draft: true',
		'---',
		'',
		'作品正文说明（可选）。',
		'',
	].join('\n'),
};

await mkdir(dirname(target), { recursive: true });
await writeFile(target, templates[kind], 'utf8');
console.log(`已创建：${target}`);
