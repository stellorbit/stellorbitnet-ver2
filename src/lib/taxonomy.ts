// カテゴリ・タグの集計とURL。astro.config.mjs からも読み込むため、実行時の import を持たせない

export type TermKind = 'category' | 'tag';

export interface Term<T> {
	name: string;
	slug: string;
	posts: T[];
}

// これより少ない件数のカテゴリは検索に登録しない（薄いページを避ける）
const MIN_INDEXED_CATEGORY_POSTS = 2;

/** 名前をURLの1区切りに変換する。区切り文字やファイル名に使えない文字は "-" にする（日本語はそのまま） */
export function toTermSlug(name: string): string {
	return name
		.trim()
		.toLowerCase()
		.replace(/[\\/?#%:*"<>|\s]+/g, '-')
		.replace(/^\.+/, '');
}

export function termUrl(kind: TermKind, name: string): string {
	return `/${kind}/${encodeURIComponent(toTermSlug(name))}/`;
}

export function isIndexableTerm(kind: TermKind, count: number): boolean {
	return kind === 'category' && count >= MIN_INDEXED_CATEGORY_POSTS;
}

/** 件数の多い順に返す。URLが同じになる表記ゆれは1つにまとめる */
export function getTerms<T extends { categories: string[]; tags: string[] }>(
	posts: T[],
	kind: TermKind,
): Term<T>[] {
	const terms = new Map<string, Term<T>>();
	for (const post of posts) {
		for (const name of kind === 'category' ? post.categories : post.tags) {
			const slug = toTermSlug(name);
			if (!slug) continue;
			const term = terms.get(slug) ?? { name, slug, posts: [] };
			if (!term.posts.includes(post)) term.posts.push(post);
			terms.set(slug, term);
		}
	}
	return [...terms.values()].sort(
		(a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name, 'ja'),
	);
}
