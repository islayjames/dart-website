import type { Metadata } from 'next';
import PricingPageClient from './PricingPageClient';
import { PARTY_LABEL, passById } from '@/lib/site-facts';

const day = passById('day'), trip = passById('trip'), annual = passById('annual');
const title = 'Dart pricing: free planning, then one price for the whole party';
const description = `Planning and dining and experience alerts are free. Day Pass $${day.price}, Trip Pass $${trip.price}, and Annual Pass $${annual.price}, each for a ${PARTY_LABEL}. Passes go on sale at launch; during the beta, the Trip Pass is free with a code.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://heydart.com/pricing' },
  openGraph: { title, description, url: 'https://heydart.com/pricing', images: [{ url: '/images/v5/dart-logo-512.png', alt: 'HeyDart logo mark' }] },
  twitter: { title, description, images: ['/images/v5/dart-logo-512.png'] },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://heydart.com' },
    { '@type': 'ListItem', position: 2, name: 'Pricing', item: 'https://heydart.com/pricing' },
  ],
};

/** Interests the signup form can preselect from ?interest= (guide CTAs link here with #signup). */
const SIGNUP_INTERESTS = new Set([
  'dining-alerts',
  'beta',
  '1day-8',
  'trip-8',
  'annual-8',
  'agent',
  'creator',
]);

// Passes are not on sale yet, so the page publishes no Offer structured data.
export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ source?: string; interest?: string }>;
}) {
  const { source = 'pricing-direct', interest = '' } = await searchParams;
  const initialInterest = SIGNUP_INTERESTS.has(interest) ? interest : '';

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PricingPageClient source={source} initialInterest={initialInterest} />
    </>
  );
}
