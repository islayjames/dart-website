import type { Metadata } from 'next';
import StartTabs, { type StartIntent } from './StartTabs';

const title = 'Plan with Dart for free';
const description =
  'Start planning your Walt Disney World trip with Dart for free, set your first dining or experience alert, or get a free Trip Pass during the public beta.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://heydart.com/start' },
  openGraph: { title, description, url: 'https://heydart.com/start', images: [{ url: '/images/v5/dart-logo-512.png', alt: 'HeyDart logo mark' }] },
  twitter: { title, description, images: ['/images/v5/dart-logo-512.png'] },
};

const INTENTS: StartIntent[] = ['plan', 'dining', 'beta'];

/** Keeps ?intent= and a bounded ?source= so the Dart app can attribute each sign-up to a page. */
export default async function StartPage({ searchParams }: { searchParams: Promise<{ intent?: string; source?: string }> }) {
  const { intent = '', source = '' } = await searchParams;
  const initialIntent = (INTENTS as string[]).includes(intent) ? (intent as StartIntent) : 'plan';
  const safeSource = /^[a-z0-9-]{1,64}$/.test(source) ? source : `start-${initialIntent}`;
  return <StartTabs key={initialIntent} initialIntent={initialIntent} source={safeSource} />;
}
