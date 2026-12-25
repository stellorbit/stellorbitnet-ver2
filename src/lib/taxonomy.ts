// カテゴリ・タグの集計とURL。astro.config.mjs からも読み込むため、実行時の import を持たせない

export type TermKind = 'category' | 'tag';

/** 子カテゴリ名 → 親カテゴリ名（src/content/categories.json。CMSで編集する） */
export type CategoryParents = Record<string, string>;

export interface Term<T> {
	name: string;
	slug: string;
	posts: T[];
	/** 親カテゴリのslug（子カテゴリのみ） */
	parent?: string;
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

/** 子のslug → 親の名前。階層は2段までとし、自分自身や子を親にした指定は無視する */
function toParentMap(parents: CategoryParents): Map<string, string> {
	const entries = Object.entries(parents).filter(([, parent]) => typeof parent === 'string');
	const childSlugs = new Set(entries.map(([child]) => toTermSlug(child)));
	return new Map(
		entries
			.map(([child, parent]): [string, string] => [toTermSlug(child), parent])
			.filter(([child, parent]) => {
				const parentSlug = toTermSlug(parent);
				return child !== '' && parentSlug !== '' && child !== parentSlug && !childSlugs.has(parentSlug);
			}),
	);
}

/** 件数の多い順に返す。URLが同じになる表記ゆれは1つにまとめる。親カテゴリには子の記事も含める */
export function getTerms<T extends { categories: string[]; tags: string[] }>(
	posts: T[],
	kind: TermKind,
	parents: CategoryParents = {},
): Term<T>[] {
	const parentMap = toParentMap(kind === 'category' ? parents : {});
	const terms = new Map<string, Term<T>>();
	const add = (name: string, post: T) => {
		const slug = toTermSlug(name);
		if (!slug) return;
		const term = terms.get(slug) ?? { name, slug, posts: [] };
		if (!term.posts.includes(post)) term.posts.push(post);
		terms.set(slug, term);
	};
	for (const post of posts) {
		for (const name of kind === 'category' ? post.categories : post.tags) {
			add(name, post);
			const parent = parentMap.get(toTermSlug(name));
			if (parent !== undefined) add(parent, post);
		}
	}
	for (const term of terms.values()) {
		const parent = parentMap.get(term.slug);
		if (parent !== undefined) term.parent = toTermSlug(parent);
	}
	return [...terms.values()].sort(
		(a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name, 'ja'),
	);
}
