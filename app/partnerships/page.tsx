import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { PARTNER_EMAIL } from '@/lib/site-facts';

const title = 'Partnerships: travel planners and creators';
const description =
  'Travel planners and creators: help the families you work with have a calmer Walt Disney World trip. Dart helps them plan for free, and with a pass, stays with them in the parks.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://heydart.com/partnerships' },
  openGraph: { title, description, url: 'https://heydart.com/partnerships', images: [{ url: '/images/v5/dart-logo-512.png', alt: 'HeyDart logo mark' }] },
  twitter: { title, description, images: ['/images/v5/dart-logo-512.png'] },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://heydart.com' },
    { '@type': 'ListItem', position: 2, name: 'Partnerships', item: 'https://heydart.com/partnerships' },
  ],
};

const mail = (subject?: string) => `mailto:${PARTNER_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

export default function PartnershipsPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <PageHeader
        eyebrow="Partnerships"
        title="Help the families you work with have a calmer Disney trip."
        lead="We’re a small business and a friend of the Disney planning community. We’d love to work with the people who already help families have great trips: travel planners and creators. Dart helps those families plan for free before the trip, and with a pass, stays with them in the parks when you can’t."
      />

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 56 }}>
            <div>
              <div className="eyebrow" style={{ color: 'var(--teal)' }}>Travel planners</div>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 18 }}>You plan the trip. Dart helps on the days you can’t be there.</h2>
              <p className="lead" style={{ marginBottom: 16 }}>
                Your clients can ask Dart questions and keep their reservations in one schedule while they plan, for free.
                During the trip, with a pass, Dart helps with Lightning Lanes, standby times, dining alerts, and getting
                around.
              </p>
              <a className="btn btn-primary" href={mail('Travel planner partnership')}>Email {PARTNER_EMAIL} →</a>
            </div>
            <div className="card" style={{ padding: 28 }}>
              <h3 className="serif-i" style={{ fontSize: 22, color: 'var(--twilight)', marginBottom: 12 }}>What we’re exploring</h3>
              <ul className="check-list">
                <li>A simple way to gift Dart to a client trip</li>
                <li>A dedicated contact for issues</li>
                <li>Complimentary Annual Passes for evaluation, through individual arrangements</li>
                <li>Input on the planner experience</li>
              </ul>
              <p style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 18, fontStyle: 'italic' }}>
                We’ll be clear about what’s ready and what isn’t. We want to design partner terms with the planners who use them.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 56 }}>
            <div>
              <div className="eyebrow" style={{ color: 'var(--magenta)' }}>Creators and community</div>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 18 }}>For voices the community trusts.</h2>
              <p className="lead" style={{ marginBottom: 14 }}>
                We’d love to work with creators, bloggers, and community voices who help families have better Disney days.
                We’d like to feature your content where it helps a family in the moment, introduce Dart to audiences who’d
                benefit, and work out the details together as we go.
              </p>
              <p style={{ color: 'var(--ink-2)', fontSize: 15.5, lineHeight: 1.6, marginBottom: 22 }}>
                We only use publicly available material, and we license content fairly. If something you’ve written or
                filmed could help a family in a moment, we want it surfaced with credit and compensation.
              </p>
              <a className="btn btn-primary" href={mail('Creator partnership')}>Email {PARTNER_EMAIL} →</a>
            </div>
            <div className="card" style={{ padding: 28 }}>
              <h3 className="serif-i" style={{ fontSize: 22, color: 'var(--twilight)', marginBottom: 12 }}>What we’re exploring</h3>
              <ul className="check-list">
                <li>Featuring your content in moments where it helps</li>
                <li>Reaching audiences who’d benefit from Dart</li>
                <li>Complimentary Annual Passes, through individual arrangements</li>
                <li>Creator partnerships without canned scripts</li>
                <li>Licensing agreements that help both of us and the families we serve</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow">
          <div className="notice" style={{ padding: 22 }}>
            <strong>Partner passes and the public beta are separate.</strong> Complimentary Annual Passes are arranged
            individually with some partners and aren’t available to every applicant. The public beta’s free Trip Pass is
            open to everyone, including your clients and audience. <Link href="/pricing#beta" className="prose-link">How the beta works →</Link>
          </div>
        </div>
      </section>

      <section className="section section-deep">
        <div className="container-narrow" style={{ textAlign: 'center' }}>
          <div className="eyebrow">A note on how we work</div>
          <h2 className="h-section" style={{ marginTop: 14, marginBottom: 20 }}>Start with a conversation.</h2>
          <p className="lead" style={{ margin: '0 auto 28px', maxWidth: 640 }}>
            We’ll tell you what we can offer right now and what we’re still working out, and we’ll talk through whether
            working together makes sense.
          </p>
          <a className="btn btn-primary btn-large" href={mail()}>{PARTNER_EMAIL} →</a>
        </div>
      </section>
    </div>
  );
}
