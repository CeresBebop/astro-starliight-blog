import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import {
	publishedNotes,
	publishedProjects,
	readingMinutes,
	byDateDesc,
} from '../lib/content';
import { withBase } from '../lib/paths';

export const GET: APIRoute = async (context) => {
	const site = new URL(import.meta.env.BASE_URL, context.site ?? 'http://localhost:4321').toString();

	const notes = byDateDesc(await publishedNotes()).map((entry) => ({
		title: entry.data.title,
		description: entry.data.summary,
		pubDate: entry.data.date,
		link: new URL(withBase(`/notes/${entry.id}/`), site).toString(),
		categories: [...entry.data.tags, entry.data.category],
		customData: `<readingTime>${readingMinutes(entry)}</readingTime>`,
	}));

	const projects = byDateDesc(await publishedProjects()).map((entry) => ({
		title: entry.data.title,
		description: entry.data.summary,
		pubDate: entry.data.date,
		link: new URL(withBase(`/projects/${entry.id}/`), site).toString(),
		categories: entry.data.tags,
	}));

	const items = [...notes, ...projects].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

	return rss({
		title: 'Yu 的个人站点',
		description: '技术笔记与编程作品更新',
		site,
		items,
		customData: '<language>zh-CN</language>',
	});
};
