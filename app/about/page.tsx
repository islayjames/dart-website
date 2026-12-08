import type { Metadata } from 'next';
import NextImage from 'next/image';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { StartLink } from '@/components/v5';
import { BETA_TRIP_PASS } from '@/lib/site-facts';

export const metadata: Metadata = {
  title: 'About HeyDart: built by a Disney family',
  description:
    'HeyDart is built by a husband-and-wife team: a software founder who worked at Disneyland through college and a bespoke travel agent who homeschools their kids. They’re DVC members and annual passholders.',
  alternates: {
    canonical: 'https://heydart.com/about',
  },
  openGraph: {
    title: 'About HeyDart: built by a Disney family',
    description:
      'HeyDart is built by a husband-and-wife team: a software founder who worked at Disneyland through college and a bespoke travel agent. They’re DVC members and annual passholders.',
    url: 'https://heydart.com/about',
    images: [{ url: '/images/v5/dart-logo-512.png', alt: 'HeyDart logo mark' }],
  },
  twitter: {
    title: 'About HeyDart: built by a Disney family',
    description:
      'HeyDart is built by a husband-and-wife team: a software founder who worked at Disneyland through college and a bespoke travel agent.',
    images: ['/images/v5/dart-logo-512.png'],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://heydart.com' },
    { '@type': 'ListItem', position: 2, name: 'About', item: 'https://heydart.com/about' },
  ],
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'HeyDart',
  url: 'https://heydart.com',
  logo: 'https://heydart.com/images/v5/dart-logo-512.png',
  foundingDate: '2026',
  description:
    'HeyDart is a planning and in-park assistant for Walt Disney World guests, built by a husband-and-wife team of Disney annual passholders and DVC members.',
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'hello@heydart.com',
    contactType: 'customer support',
  },
};

const PRINCIPLES = [
  [
    'Disney trips should be easier, especially for first-timers',
    'The current system rewards expertise. People with planning fluency get the most out of their visit. We want to flatten that gap so a first-time family can have nearly as smooth a day as the annual passholder beside them.',
  ],
  [
    "We're a small business. We'll tell you how it's going.",
    "We're building this with care. We'll occasionally get something wrong and fix it the next day. We'll be open about both.",
  ],
  [
    'We use only public or licensed content',
    "No scraping creators' work. No content theft. We work with the community of writers, YouTubers, and content makers who built the planning culture, not around them.",
  ],
  [
    'Fair pricing, fair use of system resources',
    "We're committed to staying affordable for families and to not monopolizing public APIs or hammering Disney's systems. The category has good norms here. We honor them.",
  ],
  [
    'Not affiliated with Disney',
    'We are not affiliated with, endorsed by, or sponsored by The Walt Disney Company.',
  ],
] as const;

export default function AboutPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <PageHeader
        eyebrow="Why we're building this"
        title={
          <>
            We loved the existing tools.{' '}
            <span style={{ color: 'var(--gold)' }}>We built the one we wished existed.</span>
          </>
        }
      />

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'flex-start', gap: 56 }}>
            <div>
              <p className="lead" style={{ fontSize: 19, marginBottom: 22 }}>
                He worked at Disneyland through college. He says it&apos;s the most fun he&apos;s
                ever had: running rides at night, watching the parade roll past, eating churros
                for dinner. He left for software, founded and exited two companies, and is now
                Chief AI Officer at a billion-dollar company.
              </p>
              <p className="lead" style={{ fontSize: 19, marginBottom: 22 }}>
                She spent a decade at a university planning and coordinating a graduate
                research department, the kind of work that requires holding a hundred
                moving pieces together at once. She homeschools their kids and started a
                bespoke travel agency, planning custom-tailored trips for families who want
                more than a packaged vacation. She&apos;s used every Disney planning tool
                there is. She has opinions.
              </p>
              <p className="lead" style={{ fontSize: 19, marginBottom: 22 }}>
                We&apos;re DVC members, annual passholders, a Disney family. We&apos;ve spent a
                lot of time at the parks with strollers, with grandparents, in the rain, with
                hungry kids at 2 PM. We loved the existing tools. We learned from them. And we
                built the one we wished existed.
              </p>
            </div>
            <div>
              {/* position:relative is required for Next.js fill images */}
              <div
                className="art-frame"
                style={{ position: 'relative', aspectRatio: '3 / 4' }}
              >
                <NextImage
                  src="/images/v5/about-portrait.webp"
                  alt="HeyDart founders with Dart the fox in a colorful, invented park promenade"
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What we believe */}
      <section className="section section-cream">
        <div className="container">
          <div className="eyebrow">What we believe</div>
          <h2 className="h-section" style={{ marginTop: 14, marginBottom: 36, maxWidth: 720 }}>
            Five small principles we keep coming back to.
          </h2>
          <div className="grid-2" style={{ gap: 24 }}>
            {PRINCIPLES.map(([title, body]) => (
              <div key={title} className="card card-cream" style={{ padding: 26 }}>
                <h3
                  className="serif-i"
                  style={{ fontSize: 22, marginBottom: 10, color: 'var(--ink)' }}
                >
                  {title}
                </h3>
                <p style={{ color: 'var(--ink-2)', fontSize: 15, lineHeight: 1.6 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-deep">
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: 'center' }}>
            <div>
              <div className="eyebrow">Why we&apos;re in public beta</div>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 18 }}>Real park days make Dart better.</h2>
              <p className="lead" style={{ marginBottom: 16 }}>
                We can test a lot at home. We can&apos;t test a thunderstorm at 3 PM with a tired four-year-old. Before
                launch, we want real families using Dart on real trips, and we want to hear what it gets wrong.
              </p>
              <p style={{ fontSize: 15.5, lineHeight: 1.6, color: 'var(--cream-2)' }}>
                Pre-Trip planning is free. {BETA_TRIP_PASS}
              </p>
            </div>
            <div className="occasion">
              <div className="occ-when">Public beta</div>
              <h3>Try the whole thing on your next trip.</h3>
              <p>Accept the Beta Test Agreement, redeem your free Trip Pass code in Dart, and tell us how it went.</p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
                <StartLink intent="beta" source="about-beta" className="btn btn-primary" />
                <Link href="/pricing#beta" className="prose-link">How the beta works →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section">
        <div className="container-narrow" style={{ textAlign: 'center' }}>
          <h2 className="h-section" style={{ marginBottom: 18 }}>Say hello.</h2>
          <p className="lead" style={{ margin: '0 auto 22px', maxWidth: 480 }}>
            We&apos;re a small team. We read every email.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a className="btn btn-primary btn-large" href="mailto:hello@heydart.com">hello@heydart.com</a>
            <StartLink intent="plan" source="about-final" className="btn btn-secondary btn-large" />
          </div>
          <p style={{ marginTop: 22, fontSize: 14, color: 'var(--ink-3)' }}>
            Dart is not affiliated with The Walt Disney Company.{' '}
            <Link href="/disclaimer" className="prose-link">Read the full disclaimer →</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
