import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Building2, ClipboardList, MapPin, PackageCheck, Route, Warehouse } from 'lucide-react';
import { NewsCard, ServiceCards, serviceIcons } from '@/components/site-sections';
import { QuoteForm } from '@/components/quote-form';
import { services } from '@/config/services';
import { news, site } from '@/config/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const advantages = [
  { icon: Warehouse, title: 'Edmonton warehousing', text: 'Store inventory and palletized freight with an Edmonton-based team.' },
  { icon: Route, title: 'Long-haul coordination', text: 'Talk through pickup, delivery windows and the details of your route.' },
  { icon: PackageCheck, title: 'Cargo-specific planning', text: 'Discuss temperature, dimensions and handling requirements before you ship.' },
  { icon: ClipboardList, title: 'Direct dispatch contact', text: 'Send your requirements straight to the people who will review your quote.' },
];

const steps = [
  { title: 'Tell us what you need', text: 'Share the cargo or inventory, timing and any special requirements.' },
  { title: 'Get a quote', text: 'Dispatch reviews your request and confirms the details needed to quote.' },
  { title: 'Confirm the plan', text: 'Agree on the schedule, service and handling with dispatch.' },
  { title: 'Move or store your freight', text: 'Your freight moves or goes into storage according to the agreed plan.' },
];

export default function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <p className="eyebrow"><MapPin size={15} aria-hidden="true" /> {site.location}</p>
          <h1>Warehousing and freight,<br className="desktop-break" /> from Edmonton.</h1>
          <p className="hero-description">Warehousing, long-haul trucking, refrigerated freight and specialized transportation for your business.</p>
          <div className="hero-actions"><Link href="#quote" className="button button-primary">Get a Quote <ArrowRight size={19} aria-hidden="true" /></Link><Link href="#services" className="button button-secondary">Explore Services</Link></div>
        </div>
        <nav className="hero-services" aria-label="Freight and warehousing services">
          {services.map(({ slug, title, icon }) => {
            const Icon = serviceIcons[icon];
            return <Link href={`/services/${slug}`} key={slug}><Icon size={19} aria-hidden="true" />{title}</Link>;
          })}
        </nav>
        <div className="hero-image">
          <Image src="/images/hero.webp" alt="A white semi-truck outside an industrial warehouse with loading docks" fill sizes="(max-width: 1260px) 95vw, 1200px" preload />
        </div>
        <div className="affiliation"><Link href="/news/transwest-express-joins-guardium-group"><Building2 size={22} aria-hidden="true" /> {site.affiliation}</Link></div>
      </section>

      <section className="section advantage-section">
        <div className="container advantage-layout">
          <div className="section-heading"><p className="eyebrow">The Advantage</p><h2>Storage and transport with one dispatch team.</h2><p>Start the conversation in Edmonton, whether you need storage, transportation or both.</p></div>
          <div className="advantage-grid">
            {advantages.map(({ icon: Icon, title, text }) => <article key={title} className="advantage-card"><div className="icon-badge"><Icon size={23} aria-hidden="true" /></div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section container" id="services">
        <div className="section-heading section-heading-row"><div><p className="eyebrow">Our Services</p><h2>Warehousing and freight services</h2></div><Link href="/services" className="text-link">View all services <ArrowRight size={18} aria-hidden="true" /></Link></div>
        <ServiceCards />
      </section>

      <section className="section process-section"><div className="container"><div className="section-heading"><h2>How It Works</h2></div>
        <ol className="steps">{steps.map(({ title, text }, index) => <li key={title}><span className="step-number" aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </div></section>

      <section className="section quote-section" id="quote"><div className="container"><QuoteForm instance="home-quote" /></div></section>

      <section className="section container"><div className="section-heading section-heading-row"><h2>Latest news</h2><Link href="/news" className="text-link">View all news <ArrowRight size={18} aria-hidden="true" /></Link></div><NewsCard post={news[0]} /></section>
    </>
  );
}
