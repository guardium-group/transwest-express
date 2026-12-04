import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { PageIntro } from '@/components/site-sections';
import { news, site } from '@/config/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return news.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = news.find((item) => item.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.summary, alternates: { canonical: `/news/${post.slug}` }, openGraph: { type: 'article', images: [post.image] } };
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const post = news.find((item) => item.slug === slug);
  if (!post) notFound();

  return <article className="container article-page interior">
    <Link href="/news" className="text-link back-link"><ArrowLeft size={17} aria-hidden="true" /> All news</Link>
    <PageIntro label={post.category} title={post.title} summary={post.summary} />
    <Image className="article-image" src={post.image} alt={post.alt} width={1200} height={520} sizes="(max-width: 1260px) 95vw, 1200px" preload />
    <div className="article-copy">{post.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
    </div>
  </article>;
}
