import type { ImageMetadata } from 'astro';
import { astroPosts } from '../content/astro-posts';

const thumbnailModules = import.meta.glob<ImageMetadata>('../assets/post-thumbnails/*.webp', {
  eager: true,
  import: 'default',
});

const thumbnailBySlug = new Map<string, ImageMetadata>(
  Object.entries(thumbnailModules).map(([path, image]) => [
    path.split('/').pop()!.replace(/\.webp$/, ''),
    image,
  ]),
);

export interface ListedPost {
  slug: string;
  title: string;
  description?: string;
  pubDate: Date;
  updatedDate?: Date;
  tags: string[];
  categories: string[];
  primaryCategory?: string;
  link: string;
  isAiGenerated?: boolean;
  thumbnail?: ImageMetadata;
}

export async function getListedPosts(): Promise<ListedPost[]> {
  return astroPosts
    .filter((post) => !post.draft)
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      description: post.description,
      pubDate: post.pubDate,
      updatedDate: post.updatedDate,
      tags: post.tags,
      categories: post.categories,
      primaryCategory: post.categories[0],
      link: `/posts/${post.slug}/`,
      isAiGenerated: post.isAiGenerated ?? false,
      thumbnail: thumbnailBySlug.get(post.slug),
    }))
    .sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
}
