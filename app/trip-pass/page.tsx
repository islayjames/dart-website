import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { StartLink } from '@/components/v5';
import { BETA_TRIP_PASS, PARTY_LABEL, PASS_SALE_STATUS, PASS_TERMS, buyHref, buyLabel, passById } from '@/lib/site-facts';

const trip = passById('trip');
const title = 'Trip Pass: Dart for your whole Disney World vacation';
const description = `The Trip Pass covers up to 7 park days in a 15-day window, rest days included, for a ${PARTY_LABEL} at $${trip.price}. ${PASS_SALE_STATUS} ${BETA_TRIP_PASS}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://heydart.com/trip-pass' },
  openGraph: { title, description, url: 'https://heydart.com/trip-pass', images: [{ url: '/images/v5/dart-logo-512.png', alt: 'HeyDart' }] },
  twitter: { title, description, images: ['/images/v5/dart-logo-512.png'] },
};

export default function TripPassPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Trip Pass"
        title="Made for a whole vacation, rest days included."
        lead={`${trip.covers}, and Dart stays with you on the days in between. One price for a ${PARTY_LABEL}.`}
      />

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: 'center' }}>
            <div>
              <div className="eyebrow">What 7 days in 15 looks like</div>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 18 }}>Built for how real trips work.</h2>
              <p className="lead" style={{ marginBottom: 16 }}>
                Most Disney vacations are 3 to 7 park days spread over a longer stay, with resort days, Disney Springs
                visits, and travel days mixed in. The Trip Pass matches that shape.
              </p>
              {[
                ['Before you arrive', 'Planning and dining and experience alerts are free. Choose a start date a few days early if you want Dart booking Lightning Lanes when your window opens.'],
                ['Park days', 'Live waits, Lightning Lane management, dining and experience alerts that keep running, and plan changes.'],
                ['Rest days', 'Help with resort activities, Disney Springs, hotel dining, transportation, and getting ready for the next park day.'],
              ].map(([label, desc]) => (
                <div key={label} style={{ marginBottom: 16, paddingLeft: 16, borderLeft: '3px solid var(--brick)' }}>
                  <div style={{ fontWeight: 700, fontSize: 14, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--brick)', marginBottom: 4 }}>{label}</div>
                  <p style={{ fontSize: 15, color: 'var(--ink-2)', lineHeight: 1.55 }}>{desc}</p>
                </div>
              ))}
            </div>
            <div className="pcard featured" style={{ maxWidth: 380, width: '100%' }}>
              <div className="pcard-flag">Free during beta</div>
              <div className="pcard-eyebrow" style={{ marginBottom: 4 }}>{trip.eyebrow}</div>
              <div className="pcard-name">{trip.name}</div>
              <p className="pcard-body">{trip.body}</p>
              <div className="pcard-price">
                <span className="pcard-price-amount">${trip.price}</span>
                <span className="pcard-price-unit">/ {trip.unit} · {PARTY_LABEL}</span>
              </div>
              <ul className="pcard-list">{trip.list.map((l) => <li key={l}>{l}</li>)}</ul>
              <a href={buyHref('trip', 'trip-pass')} className="btn btn-primary pcard-cta">{buyLabel(trip)} →</a>
              <StartLink intent="beta" source="trip-pass" className="prose-link pcard-alt" label="Or get it free during the beta" />
              <p className="sale-note">{PASS_SALE_STATUS} {PASS_TERMS}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="section">
        <div className="container-narrow">
          <div className="eyebrow" style={{ marginBottom: 16 }}>Related</div>
          <div className="related-row">
            <Link href="/pricing">All passes and pricing →</Link>
            <Link href="/lightning-lane-help">Lightning Lane management →</Link>
            <Link href="/dining-mobile-order-help">Dining and experience alerts →</Link>
            <Link href="/first-time-disney-world">First time at Disney World →</Link>
          </div>
        </div>
      </div>

      <section className="section section-twilight">
        <div className="container-narrow" style={{ textAlign: 'center' }}>
          <div className="eyebrow">Public beta</div>
          <h2 className="h-section" style={{ marginTop: 14, marginBottom: 18 }}>Be a guest at your own vacation.</h2>
          <p className="lead" style={{ margin: '0 auto 28px' }}>{BETA_TRIP_PASS} Planning is free either way.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <StartLink intent="beta" source="trip-pass-cta" className="btn btn-primary btn-large" />
            <StartLink intent="plan" source="trip-pass-cta" className="btn btn-secondary btn-large" />
          </div>
        </div>
      </section>
    </div>
  );
}
