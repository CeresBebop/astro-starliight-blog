import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { z } from 'astro/zod';

/**
 * docs 集合保留给 Starlight 原生文档能力；自定义频道使用独立集合，
 * 通过 StarlightPage 渲染，避免与文档路由 / 侧边栏 / 搜索相互冲突。
 */
const docs = defineCollection({ loader: docsLoader(), schema: docsSchema() });

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	// cover 同时支持本地图片（image() 校验并优化）与外部 HTTPS 图床直链
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string(),
			date: z.coerce.date(),
			tags: z.array(z.string()).default([]),
			draft: z.boolean().default(false),
			demoUrl: z.url().optional(),
			repoUrl: z.url().optional(),
			featured: z.boolean().default(false),
			cover: z.union([image(), z.url()]).optional(),
		}),
});

const notes = defineCollection({
	loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		date: z.coerce.date(),
		tags: z.array(z.string()).default([]),
		category: z.string().default('技术笔记'),
		draft: z.boolean().default(false),
		readingTime: z.number().int().positive().optional(),
	}),
});

const gallery = defineCollection({
	loader: glob({ base: './src/content/gallery', pattern: '**/*.{md,mdx}' }),
	// 函数式 schema 拿到 Astro 的 image()：本地图片会被校验并转成 ImageMetadata，
	// 外部图床 HTTPS 直链走 z.string().url()，两者互不干扰。
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			date: z.coerce.date(),
			image: z.union([image(), z.url()]),
			category: z.string(),
			exif: z.string().optional(),
			draft: z.boolean().default(false),
		}),
});

export const collections = { docs, projects, notes, gallery };
