import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Boxes, MapPin, Snowflake, Truck, Warehouse } from 'lucide-react';
import { navigation, news, site } from '@/config/site';
import { services, type Service } from '@/config/services';

export const serviceIcons = { warehouse: Warehouse, truck: Truck, snowflake: Snowflake, boxes: Boxes };

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="footer-wordmark">Transwest Express</p>
          <p>Warehousing and freight, from Edmonton.</p>
          <Link className="footer-group" href="/news/transwest-express-joins-guardium-group">{site.affiliation}</Link>
        </div>
        <div><h2>Company</h2><ul>{navigation.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>
        <div><h2>Services</h2><ul>{services.map(({ slug, title }) => <li key={slug}><Link href={`/services/${slug}`}>{title}</Link></li>)}</ul></div>
        <div><h2>Dispatch</h2><p>{site.location}</p><a href={`mailto:${site.email}`}>{site.email}</a><Link className="button button-primary footer-quote" href="/contact#quote">Get a Quote</Link></div>
      </div>
      <div className="container footer-bottom"><small>© {new Date().getFullYear()} Transwest Express.</small></div>
    </footer>
  );
}

export function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
    </div>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="service-card">
      <Link href={`/services/${service.slug}`} className="service-card-link" aria-label={`Explore ${service.title}`}>
        <div className="service-image"><Image src={service.image} alt={service.alt} fill sizes="(max-width: 560px) 95vw, (max-width: 960px) 48vw, 25vw" /></div>
        <div className="service-card-content">
          <h3>{service.title}</h3><p>{service.summary}</p>
          <span className="text-link">Explore service <ArrowRight size={17} aria-hidden="true" /></span>
        </div>
      </Link>
    </article>
  );
}

export function NewsCard({ post }: { post: (typeof news)[number] }) {
  return (
    <article className="news-card">
      <Image src={post.image} alt={post.alt} width={720} height={450} sizes="(max-width: 680px) 100vw, 40vw" />
      <div className="news-card-content">
        <p className="eyebrow">{post.category}</p><h3>{post.title}</h3><p>{post.summary}</p>
        <Link className="text-link" href={`/news/${post.slug}`}>Read the announcement <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </article>
  );
}

export function PageIntro({ label, title, summary }: { label: string; title: string; summary: string }) {
  return <div className="page-intro"><p className="eyebrow">{label}</p><h1>{title}</h1><p>{summary}</p></div>;
}

export function QuoteBanner({ service }: { service?: Service }) {
  const url = service ? `/contact?service=${service.slug}#quote` : '/contact#quote';
  return <section className="quote-banner"><div><p className="eyebrow"><MapPin size={15} aria-hidden="true" /> {site.location}</p><h2>Tell us what you need.</h2></div><Link href={url} className="button button-primary">Get a Quote</Link></section>;
}
