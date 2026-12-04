import type { Metadata } from 'next';
import { NewsCard, PageIntro } from '@/components/site-sections';
import { news } from '@/config/site';

export const metadata: Metadata = { title: 'News', description: 'Company announcements and news from Transwest Express in Edmonton.', alternates: { canonical: '/news' } };

export default function News() {
  return <div className="container interior">
    <PageIntro label="Company News" title="News from Transwest Express" summary="Company updates and announcements from our Edmonton team." />
    <div className="news-list">{news.map((post) => <NewsCard key={post.slug} post={post} />)}</div>
  </div>;
}
