import type { Metadata } from 'next';
import NextImage from 'next/image';
import Link from 'next/link';
import ProductHero from '@/components/ProductHero';
import { Access, FinalFox, LimitCards, Phone, PhoneSteps, StartLink } from '@/components/v5';
import { BETA_TRIP_PASS, CTA, LOWEST_PRICE, PASS_SALE_STATUS } from '@/lib/site-facts';

const title = 'Lightning Lane Multi Pass management with Dart';
const description =
  'Tell Dart which Walt Disney World rides matter most. With a pass, Dart books the rides you set alerts for when your window opens, books your next one after you tap in, and moves times when better ones open.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://heydart.com/lightning-lane-help' },
  openGraph: { title, description, url: 'https://heydart.com/lightning-lane-help', images: [{ url: '/images/v5/dart-logo-512.png', alt: 'HeyDart' }] },
  twitter: { title, description, images: ['/images/v5/dart-logo-512.png'] },
};

export default function LightningLaneHelpPage() {
  return (
    <div className="p5">
      <ProductHero
        eyebrow="Lightning Lane management"
        access="pass"
        shot="16-plan-ll-booked-tapin"
        shotAlt="Dart booking the next Lightning Lane on today’s plan"
        title="Let Dart look after your Lightning Lanes."
        lead="Tell Dart which rides matter most and what times work for your family. With a pass, Dart watches Lightning Lane Multi Pass availability and books, replaces, or reschedules your selections when a better time opens, with the rest of your day in mind."
      >
        <StartLink intent="beta" source="lightning-lane-help" className="btn btn-primary btn-large" />
        <Link href="/pricing" className="btn btn-secondary btn-large">See passes</Link>
      </ProductHero>

      <section className="section-tight">
        <div className="container">
          <div className="inline-cta">
            <p><Access kind="free" /> <strong style={{ color: 'var(--twilight)', marginLeft: 6 }}>Lightning Lane reservations you already have show up on your plan for free.</strong> Alerts and management come with a pass, including before you arrive.</p>
            <Link href="/pricing#compare" className="prose-link">Free and pass, side by side →</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 32 }}>
        <div className="container">
          <div className="p5-head">
            <div className="eyebrow">How it works</div>
            <h2 className="h-section">You decide what matters. Dart keeps checking.</h2>
          </div>
          <PhoneSteps steps={[
            { shot: '07-plan-day-planning', title: 'Tell Dart what you want', body: 'The meals and shows your day is built around, and which rides matter most. Dart books the rides you’ve set alerts for when your window opens.' },
            { shot: '17-chat-ll-moved', title: 'Ask for changes anytime', body: 'Want an earlier ride? Ask once. Dart keeps looking and makes the switch when a better time opens.', crop: true },
            { shot: '16-plan-ll-booked-tapin', title: 'Dart books the next one', body: 'When you scan in at one ride, Dart books the next ride you set an alert for, for everyone who scanned in, and it shows up on today’s plan with the return window.' },
          ]} />
        </div>
      </section>

      <section className="section section-cream" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: 'center' }}>
            <div>
              <div className="eyebrow">An example</div>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 18 }}>The change you asked for, made for you.</h2>
              <p className="lead" style={{ marginBottom: 16 }}>
                That morning you told Dart an earlier Na’vi River Journey was worth giving up your 1:30 Kali River Rapids.
                Nobody wanted to get soaked on a cool day. At 12:40, a 1:00 PM return time opened, and you were already in
                Pandora.
              </p>
              <p style={{ color: 'var(--ink-2)', fontSize: 16, lineHeight: 1.6 }}>
                Dart made the swap and let you know. You didn’t have to refresh anything while waiting in line. A swap is
                one change with Disney, and Dart checks before giving up a ride you may be walking to.
              </p>
            </div>
            <div className="rec-card">
              <div className="rec-card-head">
                <div className="rec-card-avatar"><NextImage src="/images/v5/dart-running.webp" alt="" width={56} height={56} /></div>
                <div>
                  <div className="rec-card-eyebrow">Done · the change you asked for</div>
                  <div className="rec-card-title">Na’vi River Journey, 1:00 PM</div>
                </div>
              </div>
              <p className="rec-card-body">
                I booked <strong>Na’vi River Journey at 1:00 PM</strong> and released your 1:30 Kali River Rapids, like you
                asked. You’re about <strong>4 minutes away</strong>.
              </p>
              <div className="rec-card-foot"><span className="rec-meta">Lightning Lane management · <span className="mono">Trip Pass</span></span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section p5-band-gold">
        <div className="container">
          <div className="p5-split p5-split-rev">
            <div>
              <div className="eyebrow" style={{ color: 'var(--gold-deep)' }}>Before you arrive</div>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 18 }}>Start when your booking window opens.</h2>
              <p className="lead" style={{ marginBottom: 16 }}>
                Guests at Disney Resort hotels can make Multi Pass selections 7 days before check-in, for their whole stay.
                Other guests can start 3 days before their ticket begins. Choose a start date for your pass that covers
                your window, and Dart books the rides you’ve set alerts for when it opens, instead of waiting for your first
                park day.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--ink-2)', marginBottom: 22 }}>{BETA_TRIP_PASS}</p>
              <StartLink intent="beta" source="lightning-lane-early" className="btn btn-primary" />
            </div>
            <div className="p5-pair">
              <figure><Phone shot="12-pass-activation" size="sm" alt="Choosing when a Trip Pass starts" /><figcaption>Choose when your pass starts</figcaption></figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 18 }}>What you still do</div>
          <LimitCards items={[
            ['You buy Lightning Lane access in My Disney Experience', 'Dart manages selections on Multi Pass you’ve already purchased. It doesn’t buy Multi Pass or Single Pass for you.'],
            ['Lightning Lane Single Pass', 'Dart shows the ones you’ve bought on your plan and works the rest of the day around them.'],
            ['No guarantees on availability', 'Disney controls Lightning Lane inventory. Dart watches closely and acts on openings that fit what you asked for; it can’t create them.'],
            ['Walt Disney World only', 'Dart supports Walt Disney World. Disneyland isn’t supported.'],
          ]} />
        </div>
      </section>

      <section className="section-tight">
        <div className="container-narrow">
          <div className="eyebrow" style={{ marginBottom: 16 }}>Related</div>
          <div className="related-row">
            <Link href="/guides/is-lightning-lane-worth-it-disney-world">Is Lightning Lane worth it? →</Link>
            <Link href="/how-it-works#in-trip">In-Trip help with Dart →</Link>
            <Link href="/trip-pass">Trip Pass details →</Link>
          </div>
        </div>
      </section>

      <section className="section section-twilight">
        <div className="container-narrow" style={{ textAlign: 'center' }}>
          <FinalFox src="/images/v5/home-spot-1.webp" />
          <h2 className="h-section" style={{ marginBottom: 18 }}>Spend more of your day on the rides.</h2>
          <p className="lead" style={{ margin: '0 auto 28px' }}>
            {BETA_TRIP_PASS} Passes start at ${LOWEST_PRICE} for a park day. {PASS_SALE_STATUS}
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <StartLink intent="beta" source="lightning-lane-final" className="btn btn-primary btn-large" />
            <StartLink intent="plan" source="lightning-lane-final" className="btn btn-secondary btn-large" label="Or plan for free" arrow={false} />
          </div>
          <p style={{ marginTop: 20 }}><Link href="/pricing#passes" className="prose-link">{CTA.passes} →</Link></p>
        </div>
      </section>
    </div>
  );
}
