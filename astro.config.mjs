// @ts-check

import fs from 'node:fs/promises';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { astroPosts } from './src/content/astro-posts.ts';
import categoryParents from './src/content/categories.json';
import { getTerms, isIndexableTerm } from './src/lib/taxonomy.ts';

// draft: true の記事と非公開ページは、本番ビルドの出力とサイトマップから除外する（dev では閲覧可）
const draftPaths = new Set(
  astroPosts
    .filter((post) => post.draft)
    .map(({ slug }) => {
      // 空や区切り文字を含むslugは削除対象が広がるため、ビルドを止める
      if (!/^[\w-]+$/.test(slug)) throw new Error(`下書きのslugが不正です: "${slug}"`);
      return `/posts/${slug}/`;
    }),
);

// 一旦非公開にするページ。ソースは残してあり、ここから外せば再公開できる（配下のページも対象）
const hiddenPaths = ['/tools/', '/chorddraft/', '/chordlaunchpad/'];

// noindex にするカテゴリページ（タグページはすべて noindex）
const noindexCategoryPaths = new Set(
  getTerms(astroPosts.filter((post) => !post.draft), 'category', categoryParents)
    .filter((term) => !isIndexableTerm('category', term.posts.length))
    .map((term) => `/category/${term.slug}/`),
);

/** @param {string} page */
function isInSitemap(page) {
  const path = decodeURIComponent(new URL(page).pathname);
  return !draftPaths.has(path)
    && !hiddenPaths.some((hidden) => path.startsWith(hidden))
    && !path.startsWith('/tag/')
    && !noindexCategoryPaths.has(path);
}

/** @returns {import('astro').AstroIntegration} */
function excludeDrafts() {
  return {
    name: 'exclude-drafts',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        for (const excludedPath of [...draftPaths, ...hiddenPaths]) {
          await fs.rm(new URL(`.${excludedPath}`, dir), { recursive: true, force: true });
          logger.info(`非公開のページを出力から除外: ${excludedPath}`);
        }
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://stellorbit.net',

  build: {
    inlineStylesheets: 'always',
  },

  integrations: [
    mdx(),
    sitemap({ filter: isInSitemap }),
    excludeDrafts(),
  ],
});
