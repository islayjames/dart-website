'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NextImage from 'next/image';
import { COMING_SOON, CTA, alertHref } from '@/lib/site-facts';

const NAV_LINKS = [
  { href: '/pricing', label: 'Pricing' },
  { href: '/guides', label: 'Guides' },
  { href: '/learn', label: 'FAQ' },
  { href: '/about', label: 'About' },
] as const;

/** Product menu: the free Pre-Trip column, the In-Trip (pass) column, and Coming soon. */
const PRODUCT_GROUPS = [
  {
    label: 'Pre-Trip', access: 'free', sub: 'Plan the key parts of your trip, free.', items: [
      { href: '/how-it-works#pre-trip', title: 'A plan for each day', body: 'Which park on which day, with meals, shows, and fireworks on one calendar.' },
      { href: '/dining-mobile-order-help', title: 'Dining and experience alerts', body: 'Name the table or appointment you want. Dart tells you when it opens.' },
      { href: '/how-it-works#setup', title: 'Your reservations in one place', body: 'Connect My Disney Experience to see what you’ve already booked.' },
    ],
  },
  {
    label: 'In-Trip', access: 'pass', sub: 'Dart helps run the day with live park data.', items: [
      { href: '/lightning-lane-help', title: 'Lightning Lane management', body: 'Dart books the rides you’ve set alerts for and moves times when better ones open.' },
      { href: '/how-it-works#in-trip', title: 'Help during the day', body: 'Live waits, walking routes, and rain timing when you ask.' },
      { href: '/pricing#trip-pass', title: 'Rest days', body: 'The Trip Pass covers the days in between, too.' },
    ],
  },
] as const;

const PRODUCT_PATHS = ['/how-it-works', '/dining-mobile-order-help', '/lightning-lane-help'];

/** Site-wide sticky navigation: Product menu, top links, two intent CTAs, mobile menu. */
export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.nav-group')) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('click', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('click', close); document.removeEventListener('keydown', esc); };
  }, [open]);

  const productActive = PRODUCT_PATHS.includes(pathname);

  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="nav-inner">
        <Link href="/" className="brand" aria-label="HeyDart home">
          <NextImage src="/images/v5/dart-logo-72.webp" alt="" width={36} height={36} style={{ borderRadius: 9, display: 'block' }} priority />
          <span>heydart</span>
          <span className="nav-beta">Beta</span>
        </Link>

        <div className="nav-links">
          <div className={`nav-group${open ? ' open' : ''}${productActive ? ' active' : ''}`}>
            <button className="nav-group-btn" aria-expanded={open} aria-controls="product-menu" onClick={() => setOpen(!open)}>
              Product{' '}
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <div className="nav-menu nav-mega" id="product-menu">
              {PRODUCT_GROUPS.map((g) => (
                <div key={g.label} className={`nav-mega-col ${g.access}`}>
                  <div className="nav-mega-k">{g.label}<span className={`access access-${g.access}`}>{g.access === 'free' ? 'Free' : 'With a pass'}</span></div>
                  <div className="nav-mega-sub">{g.sub}</div>
                  {g.items.map((it) => (
                    <Link key={it.title} href={it.href}><strong>{it.title}</strong><span>{it.body}</span></Link>
                  ))}
                </div>
              ))}
              <div className="nav-mega-col soon">
                <div className="nav-mega-k">Coming soon<span className="access access-beta">Soon</span></div>
                {COMING_SOON.map((c) => (
                  <div key={c.title} className="nav-soon"><strong>{c.title}</strong><span>{c.body}</span></div>
                ))}
              </div>
              <div className="nav-mega-foot">
                <p>Plan in chat with Dart, on the web or on your phone.</p>
                <div className="nav-mega-links">
                  <a href={alertHref('nav-menu')} className="prose-link">{CTA.dining} →</a>
                  <Link href="/how-it-works" className="prose-link">See how Dart works →</Link>
                </div>
              </div>
            </div>
          </div>
          {NAV_LINKS.map(({ href, label }) => (
            <Link key={href} href={href} className={pathname === href ? 'active' : ''}>{label}</Link>
          ))}
        </div>

        <a href={alertHref('nav')} className="nav-cta-alt">{CTA.dining}</a>
        <Link href="/start?intent=plan&source=nav" className="nav-cta">Plan for free</Link>

        <button
          className="nav-burger"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d={mobileOpen ? 'M4 4l10 10M14 4 4 14' : 'M3 5h12M3 9h12M3 13h12'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div id="mobile-menu" className={`nav-mobile${mobileOpen ? ' open' : ''}`}>
        <Link href="/how-it-works">How it works</Link>
        {PRODUCT_GROUPS.map((g) => (
          <div key={g.label}>
            <div className="nav-mobile-label">{g.label}<span className={`access access-${g.access}`}>{g.access === 'free' ? 'Free' : 'With a pass'}</span></div>
            {g.items.map((it) => <Link key={it.title} href={it.href}>{it.title}</Link>)}
          </div>
        ))}
        <div className="nav-mobile-label">Coming soon</div>
        {COMING_SOON.map((c) => <div key={c.title} className="nav-mobile-soon">{c.title}</div>)}
        <div className="nav-mobile-label">More</div>
        {NAV_LINKS.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        <div className="nav-mobile-ctas">
          <Link href="/start?intent=plan&source=nav-mobile" className="btn btn-primary">{CTA.plan} →</Link>
          <a href={alertHref('nav-mobile')} className="btn btn-secondary">{CTA.dining} →</a>
        </div>
      </div>
    </nav>
  );
}
