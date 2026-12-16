// Blog post index. Newest first. Each post's body lives in
// src/app/blog/<slug>/page.tsx; this list feeds /blog/, the sitemap and
// each post's metadata, so a new post needs an entry here too.
export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  author: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'december-2026-update',
    title: 'December update: nearby sharing on ContinuityKit 2.0, a cheaper Room Light',
    description:
      'iFly moved nearby library sharing to ContinuityKit 2.0, cut Room Light from about 32 to 6 bytes per pixel of render targets, and fixed five Sentry crashes and hangs.',
    date: '2026-12-16',
    author: 'Joe Mattiello',
  },
];

export const SITE_URL = 'https://ifly-emu.com';

export function postBySlug(slug: string): BlogPost {
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unknown blog post: ${slug}`);
  return post;
}

export function postUrl(slug: string): string {
  return `${SITE_URL}/blog/${slug}/`;
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
