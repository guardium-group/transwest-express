import type { Metadata } from 'next';
import { Mail, MapPin } from 'lucide-react';
import { QuoteForm } from '@/components/quote-form';
import { PageIntro } from '@/components/site-sections';
import { findService } from '@/config/services';
import { site } from '@/config/site';

export const metadata: Metadata = { title: 'Contact and Quote Requests', description: 'Contact Transwest Express dispatch in Edmonton or request a warehousing or transportation quote online.', alternates: { canonical: '/contact' } };

export default async function Contact({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const selected = typeof service === 'string' ? findService(service)?.slug : undefined;

  return <div className="container interior">
    <PageIntro label="Contact Us" title="Talk to dispatch." summary="Request a quote or reach out with a question about warehousing, freight or transportation." />
    <div className="contact-layout">
      <aside className="contact-card"><h2>Edmonton dispatch</h2><p><MapPin size={19} aria-hidden="true" />{site.location}</p><p><Mail size={19} aria-hidden="true" /><a href={`mailto:${site.email}`}>{site.email}</a></p></aside>
      <section id="quote" aria-label="Quote request"><QuoteForm key={selected} initialService={selected} instance="contact-quote" /></section>
    </div>
  </div>;
}
