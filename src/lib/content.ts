import { getCollection, type CollectionEntry } from 'astro:content';

export type ProjectEntry = CollectionEntry<'projects'>;
export type NoteEntry = CollectionEntry<'notes'>;
export type GalleryEntry = CollectionEntry<'gallery'>;

/** 统一过滤草稿：列表、首页预览、RSS、搜索索引均使用这些函数。 */
export async function publishedProjects() {
	return getCollection('projects', ({ data }) => data.draft !== true);
}

export async function publishedNotes() {
	return getCollection('notes', ({ data }) => data.draft !== true);
}

export async function publishedGallery() {
	return getCollection('gallery', ({ data }) => data.draft !== true);
}

export function byDateDesc<T extends { data: { date: Date } }>(entries: T[]): T[] {
	return [...entries].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function formatDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}

/**
 * 中英文混排阅读时长估算：中文 300 字/分钟，英文 200 词/分钟，最少 1 分钟。
 * 若 frontmatter 提供了 readingTime，则优先使用人工覆盖值。
 */
export function readingMinutes(entry: NoteEntry): number {
	if (typeof entry.data.readingTime === 'number') return entry.data.readingTime;
	const body = (entry.body ?? '').replace(/^---[\s\S]*?---\s*/, '');
	const cjk = (body.match(/[\u3400-\u4dbf\u4e00-\u9fff]/g) ?? []).length;
	const latin = (
		body
			.replace(/[\u3400-\u4dbf\u4e00-\u9fff]/g, ' ')
			.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) ?? []
	).length;
	return Math.max(1, Math.ceil(cjk / 300 + latin / 200));
}
