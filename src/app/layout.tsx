import type { Metadata } from 'next';
import { Footer } from '@/components/site-sections';
import { Header } from '@/components/header';
import { site } from '@/config/site';
import '@fontsource-variable/manrope';
import '@fontsource-variable/dm-sans';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Edmonton Warehousing & Freight | Transwest Express', template: '%s | Transwest Express' },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name, locale: 'en_CA', images: ['/images/hero.webp'] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const business = {
    '@context': 'https://schema.org', '@type': 'Organization', name: site.name,
    url: site.url, email: site.email, logo: `${site.url}/images/logo.webp`,
    address: { '@type': 'PostalAddress', addressLocality: 'Edmonton', addressRegion: 'AB', addressCountry: 'CA' },
    parentOrganization: { '@type': 'Organization', name: 'Guardium Group of Companies' },
  };

  return (
    <html lang="en-CA" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
