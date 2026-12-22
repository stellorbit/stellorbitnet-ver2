# Astro Starter Kit: Blog

```sh
npm create astro@latest -- --template blog
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

Features:

- ✅ Minimal styling (make it your own!)
- ✅ 100/100 Lighthouse performance
- ✅ SEO-friendly with canonical URLs and Open Graph data
- ✅ Sitemap support
- ✅ RSS Feed support
- ✅ Markdown & MDX support

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
├── public/
├── src/
│   ├── components/
│   ├── content/
│   ├── layouts/
│   └── pages/
├── astro.config.mjs
├── README.md
├── package.json
└── tsconfig.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Posts are written as Astro components in `src/articles/` and exposed as routes by `src/pages/posts/`. Their metadata (title, dates, tags, table of contents) lives in `src/content/astro-posts.ts`. See [docs/astro-post-workflow.md](docs/astro-post-workflow.md) for the workflow.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `pnpm run cms`            | Starts browser-based CMS at `localhost:8322`     |

## TypeScript 7 と 6 の併存

- `tsc`（`pnpm run typecheck`）は TypeScript 7（`@typescript/native`）。対象は `.ts` ファイル。
- `typescript` という名前には TypeScript 6 互換パッケージ（`@typescript/typescript6`）を割り当てている。`astro check` と ESLint はこの API を使い、`.astro` の型検査は `pnpm run check` が担う。
- `typescript-eslint` と `@astrojs/check` の peer 指定が TypeScript 7 に対応したら、別名をやめて `typescript` を 7 に一本化する。

## Credit

This theme is based off of the lovely [Bear Blog](https://github.com/HermanMartinus/bearblog/).

# stellorbitnet-ver2
