'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { navigation } from '@/config/site';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
    }}>
      <div className="container header-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)} aria-label="Transwest Express home">
          <Image src="/images/logo.webp" alt="" width={178} height={80} preload />
        </Link>
        <button id="menu-toggle" className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-navigation" className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {navigation.map(({ href, label }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));
            return <Link key={href} href={href} className={active ? 'nav-active' : undefined} aria-current={pathname === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>;
          })}
          <Link className="button button-primary mobile-quote" href="/contact#quote" onClick={() => setOpen(false)}>Get a Quote</Link>
        </nav>
        <Link className="button button-primary header-quote" href="/contact#quote">Get a Quote</Link>
      </div>
    </header>
  );
}
