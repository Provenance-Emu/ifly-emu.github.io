import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';
import { BLOG_POSTS, formatPostDate, SITE_URL } from '@/data/blog';
import { SHARE_IMAGE } from '@/components/blog/BlogArticle';

const DESCRIPTION =
  'Development updates on iFly, the Dreamcast, NAOMI and Atomiswave emulator for iPhone, iPad and Apple TV.';

export const metadata: Metadata = {
  title: 'Blog',
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/blog/` },
  openGraph: { url: `${SITE_URL}/blog/`, title: 'iFly blog', description: DESCRIPTION, images: [SHARE_IMAGE] },
  twitter: { card: 'summary_large_image', title: 'iFly blog', description: DESCRIPTION, images: [SHARE_IMAGE.url] },
};

export default function BlogIndex() {
  return (
    <div className="min-h-screen bg-ink">
      <PageHeader title="Blog" subtitle="What changed in iFly, and what didn't yet." />
      <div className="container mx-auto max-w-3xl px-4 py-12">
        <ul className="space-y-6">
          {BLOG_POSTS.map((post) => (
            <li key={post.slug} className="card-glass p-6">
              <p className="text-sm text-gray-500">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              </p>
              <h2 className="mt-1 text-xl font-semibold text-white">
                <Link href={`/blog/${post.slug}/`} className="hover:text-orange-300">{post.title}</Link>
              </h2>
              <p className="mt-2 text-gray-400">{post.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
