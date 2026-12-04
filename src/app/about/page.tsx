import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageIntro, QuoteBanner } from '@/components/site-sections';
import { site } from '@/config/site';

export const metadata: Metadata = { title: 'About Us', description: site.description, alternates: { canonical: '/about' } };

export default function About() {
  return <div className="container interior">
    <PageIntro label="About Us" title="Edmonton is our base." summary="Transwest Express provides warehousing and transportation for businesses that need to store or move freight." />
    <div className="detail-grid">
      <div className="detail-copy"><h2>Warehousing and transport</h2><p>From our base in Edmonton, Alberta, we help businesses plan for incoming inventory and outbound freight. Our services include warehousing, long-haul trucking, refrigerated freight, and specialized transportation.</p><h2>{site.affiliation}</h2><p>Transwest Express is now part of Guardium Group of Companies. Reach our Edmonton dispatch team with a quote request or service question.</p><Link href="/news/transwest-express-joins-guardium-group" className="text-link">Read the announcement <ArrowRight size={17} aria-hidden="true" /></Link></div>
      <Image className="detail-image" src="/images/hero.webp" alt="A white semi-truck beside an industrial warehouse" width={900} height={700} sizes="(max-width: 760px) 95vw, 50vw" preload />
    </div>
    <QuoteBanner />
  </div>;
}
