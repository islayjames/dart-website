import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import FAQAccordion from '@/components/FAQAccordion';
import { FAQ_ENTRIES } from '@/lib/faq-data';
import { StartLink } from '@/components/v5';

const title = 'Dart FAQ: questions families ask';
const description =
  'Getting started with Dart, what’s free, passes and prices, the public beta, how Dart connects to My Disney Experience, and what Dart can and can’t do at Walt Disney World.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://heydart.com/learn' },
  openGraph: { title, description, url: 'https://heydart.com/learn', images: [{ url: '/images/v5/dart-logo-512.png', alt: 'HeyDart logo mark' }] },
  twitter: { title, description, images: ['/images/v5/dart-logo-512.png'] },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://heydart.com' },
    { '@type': 'ListItem', position: 2, name: 'FAQ', item: 'https://heydart.com/learn' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ENTRIES.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export default function LearnPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <PageHeader
        eyebrow="FAQ"
        title="Questions families ask about Dart."
        lead="Getting started, what’s free, passes, the public beta, and what Dart can and can’t do."
      />

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container-narrow">
          <FAQAccordion />
        </div>
      </section>

      <section className="section section-deep">
        <div className="container-narrow" style={{ textAlign: 'center' }}>
          <h2 className="h-section" style={{ marginBottom: 22 }}>
            Got a question we didn&apos;t answer?
          </h2>
          <p className="lead" style={{ margin: '0 auto 22px', maxWidth: 480 }}>
            We read every email.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a className="btn btn-primary btn-large" href="mailto:hello@heydart.com">hello@heydart.com</a>
            <StartLink intent="plan" source="faq-final" className="btn btn-secondary btn-large" />
          </div>
        </div>
      </section>
    </div>
  );
}
