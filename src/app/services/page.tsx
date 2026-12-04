import type { Metadata } from 'next';
import { PageIntro, QuoteBanner, ServiceCards } from '@/components/site-sections';
import { site } from '@/config/site';

export const metadata: Metadata = { title: 'Warehousing and Freight Services', description: site.description, alternates: { canonical: '/services' } };

export default function Services() {
  return <div className="container interior">
    <PageIntro label="Our Services" title="Warehousing and freight services" summary="Explore warehousing, long-haul trucking, refrigerated freight and specialized transportation from our Edmonton dispatch team." />
    <ServiceCards />
    <QuoteBanner />
  </div>;
}
