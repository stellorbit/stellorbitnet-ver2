// @ts-check

import fs from 'node:fs/promises';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { astroPosts } from './src/content/astro-posts.ts';

// draft: true の記事は、本番ビルドの出力とサイトマップから除外する（dev では閲覧可）
const draftPaths = new Set(
  astroPosts
    .filter((post) => post.draft)
    .map(({ slug }) => {
      // 空や区切り文字を含むslugは削除対象が広がるため、ビルドを止める
      if (!/^[\w-]+$/.test(slug)) throw new Error(`下書きのslugが不正です: "${slug}"`);
      return `/posts/${slug}/`;
    }),
);

/** @returns {import('astro').AstroIntegration} */
function excludeDrafts() {
  return {
    name: 'exclude-drafts',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        for (const draftPath of draftPaths) {
          await fs.rm(new URL(`.${draftPath}`, dir), { recursive: true, force: true });
          logger.info(`下書きを出力から除外: ${draftPath}`);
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
    sitemap({ filter: (page) => !draftPaths.has(new URL(page).pathname) }),
    excludeDrafts(),
  ],
});
