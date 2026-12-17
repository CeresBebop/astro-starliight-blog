/**
 * 全站路径辅助：所有站内链接都必须经过这里，兼容 GitHub Pages 子路径。
 * 例：BASE_URL 为 '/astro-starliight-blog/' 时，withBase('/notes/') → '/astro-starliight-blog/notes/'
 */
const BASE = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');

export function withBase(path: string): string {
	if (!path) return BASE || '/';
	// 外部链接、锚点、mailto 不做处理
	if (/^(https?:)?\/\//.test(path) || path.startsWith('#') || path.startsWith('mailto:')) return path;
	const normalized = path.startsWith('/') ? path : `/${path}`;
	return `${BASE}${normalized}` || '/';
}

/** 频道内标签筛选链接 */
export function tagHref(channel: 'projects' | 'notes', tag: string): string {
	return withBase(`/${channel}/?tag=${encodeURIComponent(tag)}`);
}

/** 频道内分类筛选链接 */
export function categoryHref(category: string): string {
	return withBase(`/notes/?category=${encodeURIComponent(category)}`);
}
