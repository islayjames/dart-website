import type { Metadata } from 'next';
import { Source_Serif_4, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import './v5.css';
import { SITE_DESCRIPTION } from '@/lib/site-facts';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

const sourceSerif4 = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-source-serif-4',
  style: ['normal', 'italic'],
  weight: ['400', '600', '700'],
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  weight: ['400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500'],
});

const SITE_TITLE = 'HeyDart: free Walt Disney World trip planning with Dart';

export const metadata: Metadata = {
  metadataBase: new URL('https://heydart.com'),
  title: {
    template: '%s | HeyDart',
    default: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Disney World',
    'Disney World trip planning',
    'Disney dining alerts',
    'Lightning Lane',
    'Lightning Lane Multi Pass',
    'My Disney Experience',
    'Walt Disney World',
    'HeyDart',
    'Dart',
  ],
  openGraph: {
    type: 'website',
    siteName: 'HeyDart',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: 'https://heydart.com',
    images: [{ url: '/images/v5/dart-logo-512.png', alt: 'HeyDart logo mark' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/images/v5/dart-logo-512.png'],
  },
  alternates: {
    canonical: 'https://heydart.com',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'HeyDart',
  url: 'https://heydart.com',
  logo: 'https://heydart.com/images/v5/dart-logo-512.png',
  description:
    'HeyDart makes Dart, a planning and in-park assistant for Walt Disney World families: free trip planning and dining and experience alerts, with Lightning Lane management and live help during the trip.',
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'hello@heydart.com',
    contactType: 'customer support',
  },
  foundingDate: '2026',
  sameAs: [],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'HeyDart',
  url: 'https://heydart.com',
  description:
    SITE_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif4.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
      style={
        {
          '--serif': sourceSerif4.style.fontFamily,
          '--sans': interTight.style.fontFamily,
          '--mono': jetbrainsMono.style.fontFamily,
        } as React.CSSProperties
      }
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
