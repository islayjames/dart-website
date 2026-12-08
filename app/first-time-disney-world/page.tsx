import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { StartLink } from '@/components/v5';

export const metadata: Metadata = {
  title: 'First Time at Disney World? Here\'s What to Know · Dart',
  description: 'Lightning Lane, My Disney Experience, dining reservations, and what Dart handles for a first Walt Disney World trip. Planning with Dart is free.',
  alternates: { canonical: 'https://heydart.com/first-time-disney-world' },
  openGraph: { title: 'First Time at Disney World? Here\'s What to Know · Dart', url: 'https://heydart.com/first-time-disney-world', images: [{ url: '/images/v5/dart-logo-512.png', alt: 'HeyDart' }] },
};

export default function FirstTimeDisneyWorldPage() {
  return (
    <div>
      <PageHeader
        eyebrow="First time at Disney World"
        title={<>The system is learnable. <span style={{ color: 'var(--brick)' }}>Dart learns it for you.</span></>}
        lead="Lightning Lane Multi Pass, My Disney Experience, dining reservations, mobile order. There's a lot to absorb. Dart knows how it all works so you don't have to master it before you go."
      />

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: 'start' }}>
            <div>
              <div className="eyebrow">What you actually need to know</div>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 18 }}>
                Less prep. <span style={{ color: 'var(--brick)' }}>More park.</span>
              </h2>
              <p className="lead" style={{ marginBottom: 16 }}>
                First-timers often spend weeks researching Lightning Lane strategy, dining reservation timing, and park routing. Dart handles the live decisions so you can spend that time getting excited instead of anxious.
              </p>
              <p style={{ color: 'var(--ink-2)', fontSize: 16, lineHeight: 1.6 }}>
                You still make the calls. Dart has the live data, like wait times and Lightning Lane availability, and helps you decide when the moment arrives.
              </p>
            </div>
            <div className="card" style={{ padding: 28 }}>
              <h3 className="h-card" style={{ marginBottom: 18 }}>Common first-timer questions</h3>
              {[
                ['Do I have to book every ride in advance?', 'No. Lightning Lane Multi Pass lets you reserve rides throughout the day, and with a pass Dart watches for better times as you go.'],
                ['What is My Disney Experience?', "Disney's app for tickets, dining, plans, and Lightning Lane. Dart connects to it via a standard Friends & Family link."],
                ['Will Dart book everything for me?', 'No. You buy Lightning Lane in My Disney Experience, book dining, and place mobile orders. Once you own Multi Pass, Dart can book and manage your selections with a pass.'],
                ['What if plans change?', "They always do. With a pass, Dart moves Lightning Lanes when better times open and helps you rework the day as waits change."],
              ].map(([q, a]) => (
                <div key={q as string} style={{ marginBottom: 18, paddingBottom: 18, borderBottom: '1px solid var(--rule)' }}>
                  <h4 style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 17, marginBottom: 6, color: 'var(--twilight)' }}>{q}</h4>
                  <p style={{ fontSize: 14.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>{a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section">
        <div className="container-narrow">
          <div className="eyebrow" style={{ marginBottom: 16 }}>Related guides</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
            <Link href="/guides/best-disney-world-planning-apps-families" style={{ color: 'var(--brick)', fontWeight: 600, fontSize: 15 }}>Compare Disney World planning apps →</Link>
            <Link href="/guides/which-disney-world-park-each-day" style={{ color: 'var(--brick)', fontWeight: 600, fontSize: 15 }}>Which park should you visit each day? →</Link>
            <Link href="/guides/disney-world-transportation-between-parks-resorts" style={{ color: 'var(--brick)', fontWeight: 600, fontSize: 15 }}>Transportation between parks &amp; resorts →</Link>
            <Link href="/guides/disney-skyliner-families" style={{ color: 'var(--brick)', fontWeight: 600, fontSize: 15 }}>Disney Skyliner for families →</Link>
            <Link href="/lightning-lane-help" style={{ color: 'var(--brick)', fontWeight: 600, fontSize: 15 }}>Lightning Lane help →</Link>
            <Link href="/disney-world-with-kids" style={{ color: 'var(--brick)', fontWeight: 600, fontSize: 15 }}>Disney World with kids →</Link>
            <Link href="/dining-mobile-order-help" style={{ color: 'var(--brick)', fontWeight: 600, fontSize: 15 }}>Dining and experience alerts →</Link>
          </div>
        </div>
      </div>

      <section className="section section-twilight">
        <div className="container-narrow" style={{ textAlign: 'center' }}>
          <div className="eyebrow">Planning is free</div>
          <h2 className="h-section" style={{ marginTop: 14, marginBottom: 18 }}>
            Less planning. Less scanning. More time with your family.
          </h2>
          <p className="lead" style={{ margin: '0 auto 28px' }}>
            Plan your trip with Dart for free, dining and experience alerts included. Add a pass when you want help in the parks.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <StartLink intent="plan" source="first-time-disney-world" className="btn btn-primary btn-large" />
            <StartLink intent="dining" source="first-time-disney-world" className="btn btn-secondary btn-large" />
          </div>
        </div>
      </section>
    </div>
  );
}
