import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { findService, services } from '@/config/services';
import { PageIntro, QuoteBanner } from '@/components/site-sections';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findService((await params).slug);
  if (!service) return {};
  return { title: service.title, description: service.summary, alternates: { canonical: `/services/${service.slug}` }, openGraph: { images: [service.image] } };
}

export default async function ServiceDetail({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();

  return <div className="container interior">
    <Link href="/services" className="text-link back-link"><ArrowLeft size={17} aria-hidden="true" /> All services</Link>
    <PageIntro label="Our Services" title={service.title} summary={service.summary} />
    <div className="detail-grid">
      <div className="detail-copy">
        <p>{service.intro}</p><h2>What to include in your quote request</h2>
        <ul className="check-list">{service.details.map((detail) => <li key={detail}><Check size={18} aria-hidden="true" />{detail}</li>)}</ul>
        <Link className="button button-primary" href={`/contact?service=${service.slug}#quote`}>Get a Quote <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
      <Image className="detail-image" src={service.image} alt={service.alt} width={900} height={650} sizes="(max-width: 760px) 95vw, 50vw" preload />
    </div>
    <QuoteBanner service={service} />
  </div>;
}
