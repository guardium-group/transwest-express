import Link from 'next/link';
import { PageIntro } from '@/components/site-sections';

export default function NotFound() {
  return <div className="container interior"><PageIntro label="404" title="Page not found" summary="That page may have moved. Explore our services or go back to the homepage." /><div className="hero-actions left"><Link href="/" className="button button-primary">Back to Home</Link><Link href="/services" className="button button-secondary">Explore Services</Link></div></div>;
}
