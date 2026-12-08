import type { Metadata } from 'next';
import NextImage from 'next/image';
import Link from 'next/link';
import ProductHero, { PhaseCards } from '@/components/ProductHero';
import { AlertWays, ComingSoon, FinalFox, LimitCards, PhoneSteps, StartLink } from '@/components/v5';
import { ALERT_DELIVERY, BETA_TRIP_PASS, PARTY_MAX } from '@/lib/site-facts';

const title = 'Free Disney World dining and experience alerts';
const description =
  'Name the Walt Disney World table or appointment you want, from Cinderella’s Royal Table to Bibbidi Bobbidi Boutique. Dart watches for an opening and tells you by email or push. You book in My Disney Experience.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://heydart.com/dining-mobile-order-help' },
  openGraph: { title, description, url: 'https://heydart.com/dining-mobile-order-help', images: [{ url: '/images/v5/dart-logo-512.png', alt: 'HeyDart' }] },
  twitter: { title, description, images: ['/images/v5/dart-logo-512.png'] },
};

export default function DiningMobileOrderHelpPage() {
  return (
    <div className="p5">
      <ProductHero
        eyebrow="Dining and experience alerts"
        access="free"
        shot="05-alert-dining-detail"
        shotAlt="Dining and experience alerts in Dart"
        title="Name the table or appointment you’re hoping for. Dart will watch for it."
        lead={<>Tell Dart the restaurant or experience, the day, your party size (up to {PARTY_MAX}), and the times that work. Cinderella’s Royal Table, Bibbidi Bobbidi Boutique, Savi’s Workshop, any of them. When something opens, Dart tells you {ALERT_DELIVERY}, with a Book button so you can reserve it in My Disney Experience. Alerts are free before your trip, and you don’t need an account to start: search what’s open, and set an alert if it’s full.</>}
      >
        <StartLink intent="dining" source="dining-mobile-order-help" className="btn btn-primary btn-large" />
        <Link href="/pricing#compare" className="btn btn-secondary btn-large">What’s free</Link>
      </ProductHero>

      <section className="section">
        <div className="container">
          <div className="p5-head">
            <div className="eyebrow">How alerts work</div>
            <h2 className="h-section">Three steps, and you stay in charge of the booking.</h2>
            <p className="lead">Start on the web with a quick search, no account needed, or ask Dart in chat once you’re signed in. Either way, it works like this.</p>
          </div>
          <PhoneSteps steps={[
            { shot: '04-chat-dining-alert-created', title: 'Ask in chat', body: 'Say it the way you’d say it to a friend: “Royal Table for four on Tuesday, sometime between 11:45 and 1.” Or “a Boutique appointment Tuesday morning.” Dart sets the alert.', crop: true },
            { shot: '05-alert-dining-detail', title: 'Dart keeps watch', body: 'Tables and appointments at the hardest places open up when other families change plans. Dart keeps checking so you don’t have to.' },
            { shot: '14-alert-dining-fired', title: 'Something opens', body: `You hear ${ALERT_DELIVERY}, with a Book button. Reserve it in My Disney Experience. An alert doesn’t hold the spot.`, crop: true },
          ]} />
          <AlertWays />
        </div>
      </section>

      <section className="section section-cream" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="p5-split">
            <div>
              <div className="eyebrow">Before and during your trip</div>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 24 }}>Alerts are free until your trip begins.</h2>
              <PhaseCards items={[
                ['Pre-Trip', 'free', 'Set as many as you need', 'Dining and experience alerts run from the day you set them until your trip begins, at no cost.'],
                ['In-Trip', 'pass', 'Keep them running in the parks', `Alerts still open when your trip begins keep running with a Day, Trip, or Annual Pass. ${BETA_TRIP_PASS}`],
              ]} />
              <ComingSoon />
              <div style={{ marginTop: 20 }}><Link href="/pricing#beta" className="prose-link">How the beta works →</Link></div>
            </div>
            <NextImage className="p5-art" src="/images/v5/hiw-5.webp" alt="Dart the fox waving in a colorful, invented park promenade" width={840} height={840} sizes="(max-width: 880px) 320px, 420px" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 18 }}>Good to know</div>
          <LimitCards items={[
            ['You reserve in My Disney Experience', `Dart tells you when a table or appointment opens, ${ALERT_DELIVERY}. You make the reservation, and you place any mobile orders.`],
            ['No guarantees', 'Disney controls availability. Dart watches for openings; it can’t create them or hold a spot.'],
            ['Parties of up to 8', `Alerts cover parties of up to ${PARTY_MAX}. For bigger groups, see our guide to dining with 6 to 8 people.`],
            ['Walt Disney World only', 'Dart supports Walt Disney World restaurants and experiences. Disneyland isn’t supported.'],
          ]} />
        </div>
      </section>

      <section className="section-tight">
        <div className="container-narrow">
          <div className="eyebrow" style={{ marginBottom: 16 }}>Related guides</div>
          <div className="related-row">
            <Link href="/guides/disney-dining-reservation-sold-out" style={{ color: 'var(--brick)', fontWeight: 600, fontSize: 15 }}>What to do when dining is sold out →</Link>
            <Link href="/guides/fantasmic-dining-package-worth-it" style={{ color: 'var(--brick)', fontWeight: 600, fontSize: 15 }}>Is the Fantasmic! dining package worth it? →</Link>
            <Link href="/guides/hardest-disney-world-dining-reservations" style={{ color: 'var(--brick)', fontWeight: 600, fontSize: 15 }}>Hardest dining reservations →</Link>
            <Link href="/guides/walt-disney-world-character-dining-compared" style={{ color: 'var(--brick)', fontWeight: 600, fontSize: 15 }}>Character dining compared →</Link>
            <Link href="/guides/disney-world-dining-large-groups" style={{ color: 'var(--brick)', fontWeight: 600, fontSize: 15 }}>Disney dining for groups of 6–8 →</Link>
          </div>
        </div>
      </section>

      <section className="h5-free">
        <div className="container-narrow" style={{ textAlign: 'center' }}>
          <FinalFox src="/images/v5/dart-celebrating.webp" />
          <h2>Set your first alert.</h2>
          <p style={{ fontSize: 18, lineHeight: 1.55, margin: '-12px auto 28px', maxWidth: 520 }}>It’s free before your trip. Tell Dart the table or appointment you’re hoping for.</p>
          <StartLink intent="dining" source="dining-final" className="btn h5-btn-cream btn-large" />
        </div>
      </section>
    </div>
  );
}
