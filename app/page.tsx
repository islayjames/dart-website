import type { Metadata } from 'next';
import NextImage from 'next/image';
import Link from 'next/link';
import HeroEyebrow from '@/components/HeroEyebrow';
import HomeStory from '@/components/HomeStory';
import { IconBadge, IconDart, IconHunt, IconMagic } from '@/components/Icons';
import { Access, FinalFox, StartLink } from '@/components/v5';
import {
  ALERT_DELIVERY, BETA_TRIP_PASS, CTA, PARTY_LABEL, PARTY_MAX, PASSES, PASS_SALE_STATUS, SITE_DESCRIPTION, alertHref,
} from '@/lib/site-facts';

const title = 'HeyDart: free Walt Disney World trip planning with Dart';

export const metadata: Metadata = {
  title: { absolute: title },
  description: SITE_DESCRIPTION,
  alternates: { canonical: 'https://heydart.com' },
  openGraph: { title, description: SITE_DESCRIPTION, url: 'https://heydart.com', images: [{ url: '/images/v5/dart-logo-512.png', alt: 'HeyDart logo mark' }] },
  twitter: { title, description: SITE_DESCRIPTION, images: ['/images/v5/dart-logo-512.png'] },
};

const ICONS = { day: IconDart, trip: IconHunt, annual: IconMagic } as const;

export default function HomePage() {
  return (
    <div className="h5">
      <section className="hero starlit h5-hero">
        <div className="container">
          <div className="h5-hero-grid">
            <div>
              <HeroEyebrow>Walt Disney World · Now in public beta</HeroEyebrow>
              <h1>Be a guest at<br /><span className="alt">your own vacation.</span></h1>
              <p className="lead">
                Dart plans your Walt Disney World trip with you, then keeps an eye on waits and Lightning Lanes during
                the day so you can pay attention to your family.
              </p>
              <div className="hero-ctas h5-two-ways">
                <StartLink intent="plan" source="home-hero" className="btn btn-primary btn-large" />
                <StartLink intent="dining" source="home-hero" className="btn btn-secondary btn-large" />
              </div>
              <p className="h5-hero-ways">
                <span><strong>Plan with Dart:</strong> create an account and plan the whole trip.</span>
                <span><strong>Create a free alert:</strong> search the hardest tables and experiences first, no account needed.</span>
              </p>
              <p className="h5-hero-sub">
                Dart is in public beta. Planning is free, and so are dining and experience alerts while you plan. A pass
                covers the days you’re in the parks. {BETA_TRIP_PASS}
              </p>
            </div>
            <div className="h5-stage">
              <div className="h5-stage-art">
                <NextImage
                  src="/images/v5/home-hero.webp"
                  alt="Dart the fox in a colorful, invented park promenade beneath striped canopies and lanterns"
                  width={1200}
                  height={675}
                  sizes="(max-width: 880px) 100vw, 600px"
                  priority
                />
              </div>
              <div className="st-phone" aria-label="Dart app">
                <div className="st-phone-screen">
                  <NextImage className="on" src="/images/v5/shots/13-plan-day-live.webp" alt="Today’s plan in Dart with live waits" width={580} height={1257} sizes="290px" priority />
                </div>
              </div>
              <div className="h5-toast">
                <NextImage src="/images/v5/dart-celebrating.webp" alt="" width={52} height={52} />
                <div>
                  <div className="h5-toast-k">Just now</div>
                  <p>A table for four opened at <strong>Cinderella’s Royal Table</strong>, 12:00 PM.</p>
                </div>
                <span className="h5-toast-book">Book</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section h5-alerts" id="free-alerts">
        <div className="container">
          <div className="h5-alerts-grid">
            <div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}><div className="eyebrow">Dining and experience alerts</div><Access kind="free" /></div>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 16 }}>The hardest tables and experiences, watched for free.</h2>
              <p className="lead" style={{ marginBottom: 14 }}>
                Cinderella’s Royal Table, Space 220, Bibbidi Bobbidi Boutique. See what’s open for your dates before you
                make an account. If it’s full, tap Alert me. When a spot opens, Dart tells you {ALERT_DELIVERY}.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--ink-2)', marginBottom: 24 }}>
                Many alert services charge for this. Dart’s alerts are free while you plan, right up to the day your trip starts.
              </p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
                <StartLink intent="dining" source="home-alerts" className="btn btn-primary btn-large" />
                <Link href="/dining-mobile-order-help" className="prose-link">How alerts work →</Link>
              </div>
            </div>
            <ol className="h5-alert-steps">
              <li><span className="n">1</span><div><strong>Search, no account needed</strong><span>Pick a restaurant or experience, your dates, and your party size, up to {PARTY_MAX}. The list starts with the hardest to get.</span></div></li>
              <li><span className="n">2</span><div><strong>See what’s open</strong><span>Open times come with a Book button that takes you to My Disney Experience to reserve.</span></div></li>
              <li><span className="n">3</span><div><strong>Full? Alert me</strong><span>Set the alert and create your free account in the same step. When something opens, you hear {ALERT_DELIVERY}.</span></div></li>
            </ol>
          </div>
        </div>
      </section>

      <HomeStory />

      <section className="h5-free" id="offer">
        <div className="container">
          <div className="h5-offer-head">
            <div className="eyebrow">What’s free, and what isn’t</div>
            <h2>Free before the trip. A pass once you’re there.</h2>
            <p>Plenty of families only ever use the free part, and that’s fine. Here’s where the line is.</p>
          </div>
          <div className="h5-offer">
            <div className="h5-offer-col">
              <div className="h5-offer-k">Pre-Trip <span className="h5-offer-tag">Free</span></div>
              <ul className="h5-free-list">
                <li><strong>Ask Dart anything</strong><span>Which park on which day, where to eat near your resort, what a four-year-old can ride.</span></li>
                <li><strong>A plan for each day</strong><span>Built around your party and your pace, and easy to change.</span></li>
                <li><strong>Your reservations, in one place</strong><span>Connect My Disney Experience and your dining and Lightning Lane reservations show up on the plan.</span></li>
                <li><strong>Dining and experience alerts, until your trip starts</strong><span>Name the table or the Boutique appointment you want. Dart watches for an opening and tells you {ALERT_DELIVERY}.</span></li>
              </ul>
            </div>
            <div className="h5-offer-col pass">
              <div className="h5-offer-k">In-Trip <span className="h5-offer-tag">With a pass</span></div>
              <ul className="h5-free-list">
                <li><strong>Your alerts keep running</strong><span>Dining and experience alerts keep watching through the days you’re in the parks.</span></li>
                <li><strong>Lightning Lane alerts and management</strong><span>Dart books, swaps, and reschedules your Multi Pass selections. Start your pass early if you want Dart on it when your booking window opens.</span></li>
                <li><strong>Help during the day</strong><span>Live waits, walking routes, rain timing when you ask, and a heads-up when a Lightning Lane or dining plan needs to change.</span></li>
                <li><strong>One price for the whole party</strong><span>Day, Trip, or Annual, for a {PARTY_LABEL}. {BETA_TRIP_PASS}</span></li>
              </ul>
            </div>
          </div>
          <div className="h5-offer-foot">
            <StartLink intent="plan" source="home-offer" className="btn h5-btn-cream btn-large" />
            <a href={alertHref('home-offer')} className="prose-link h5-link-cream">Or create a free alert →</a>
            <Link href="/pricing#compare" className="prose-link h5-link-cream">See the full comparison →</Link>
          </div>
        </div>
      </section>

      <section className="section home-pricing">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 56 }}>
            <div>
              <div className="eyebrow">Passes</div>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 18 }}>One price covers your whole party.</h2>
              <p className="lead" style={{ marginBottom: 22 }}>
                A pass adds In-Trip help and Lightning Lane management. It costs the same for a party of two as for a
                party of {PARTY_MAX}, with no per-person fees.
              </p>
              <div className="occasion occasion-light" style={{ marginBottom: 24 }}>
                <div className="occ-when">Public beta</div>
                <h3>The Trip Pass is free while we’re in beta.</h3>
                <p>Accept the Beta Test Agreement and we’ll email you a code for a free Trip Pass. Redeem it in Dart and choose when it starts. We’re in beta because Dart needs real families on real park days before launch.</p>
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link href="/pricing" className="btn btn-secondary">{CTA.pricing} →</Link>
              </div>
            </div>
            <div className="tier-stack">
              {PASSES.map((p) => (
                <div key={p.id} className={`tier-row${p.id === 'trip' ? ' featured' : ''}`}>
                  <IconBadge icon={ICONS[p.id]} tint="cream" size={40} />
                  <div>
                    <div className="tier-label">{p.name}{p.id === 'trip' && <span className="tier-tag">Free in beta</span>}</div>
                    <div className="tier-sub">{p.covers}</div>
                  </div>
                  <div><div className="tier-price">${p.price}</div><span className="tier-price-sub">{PARTY_LABEL}</span></div>
                </div>
              ))}
              <p style={{ fontSize: 13.5, marginTop: 4, color: 'var(--ink-2)' }}>{PASS_SALE_STATUS}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-twilight h5-founders">
        <div className="container">
          <div className="h5-founders-grid">
            <div className="h5-founders-art">
              <NextImage
                src="/images/v5/about-portrait.webp"
                alt="The HeyDart founders with Dart the fox in a colorful, invented park promenade"
                width={840}
                height={1260}
                sizes="(max-width: 880px) 90vw, 420px"
                style={{ objectPosition: 'top' }}
              />
            </div>
            <div>
              <div className="eyebrow">Who’s building Dart</div>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 20 }}>Built by a Disney family</h2>
              <p className="lead" style={{ marginBottom: 16 }}>
                We’re DVC members and annual passholders, and we’ve spent a lot of time in the parks with strollers,
                with grandparents, in the rain, and with hungry kids at 2 PM.
              </p>
              <p style={{ color: 'var(--cream-2)', fontSize: 16, lineHeight: 1.6, marginBottom: 22 }}>
                He worked at Disneyland through college and builds software. She runs a bespoke travel agency and
                has used every Disney planning tool there is. Dart is in public beta so we can learn from real
                families on real trips before launch.
              </p>
              <Link href="/about" className="prose-link">Read our story →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream h5-final">
        <div className="container-narrow" style={{ textAlign: 'center' }}>
          <FinalFox src="/images/v5/home-spot-1.webp" />
          <h2 className="h-display" style={{ marginBottom: 18 }}>Tell Dart about your trip.</h2>
          <p className="lead" style={{ margin: '0 auto 28px', maxWidth: 520 }}>It takes a few minutes, and planning is free. Or start with one alert for the table you want.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <StartLink intent="plan" source="home-final" className="btn btn-primary btn-large" />
            <StartLink intent="dining" source="home-final" className="btn btn-secondary btn-large" />
          </div>
          <p style={{ marginTop: 26, fontSize: 12.5, color: 'var(--ink-3)' }}>
            Not affiliated with The Walt Disney Company. <Link href="/disclaimer" className="prose-link">Disclaimer</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
