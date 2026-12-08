import Link from 'next/link';
import { IconBadge, IconDart, IconHunt, IconMagic } from '@/components/Icons';
import SignupForm from '@/components/SignupForm';
import { Access, FreeBand, Phone, StartLink } from '@/components/v5';
import {
  ALERT_DELIVERY, BETA_STEPS, BETA_TRIP_PASS, PARTY_LABEL, PARTY_MAX, PASSES, PASS_SALE_STATUS, PASS_TERMS, PRICE_PROMISE, alertHref, buyHref,
  buyLabel, passById,
} from '@/lib/site-facts';

const ICONS = { day: [IconDart, 'gold'], trip: [IconHunt, 'brick'], annual: [IconMagic, 'magenta'] } as const;

const FREE_ITEMS: [string, string][] = [
  ['Ask anything', 'Which park on which day, where to eat, how long the walk is, what a four-year-old can ride.'],
  ['A day-by-day plan', 'Built around your party, your pace, and the things you already booked.'],
  ['Your reservations in one place', 'Connect My Disney Experience to see your dining and Lightning Lane reservations in the plan.'],
  ['Dining and experience alerts, until your trip starts', `Name the table or the Boutique appointment you want. Dart watches for an opening and tells you ${ALERT_DELIVERY}.`],
];

type Cell = 'yes' | 'pass' | 'no';
const ACCESS_ROWS: ([string] | [string, Cell, Cell, string?])[] = [
  ['Planning'],
  ['Ask Dart questions about your trip', 'yes', 'yes'],
  ['Create and refine your itinerary', 'yes', 'yes'],
  ['Connect My Disney Experience', 'yes', 'yes'],
  ['Dining and experience alerts'],
  ['Alerts before your trip', 'yes', 'yes'],
  ['Alerts during your trip', 'no', 'pass', 'Alerts still open when the trip begins keep running with a pass'],
  ['Alerts by email or push from the Dart app', 'yes', 'yes', 'Push comes from the Dart web app on your home screen or the iPhone beta app'],
  ['Lightning Lane'],
  ['See your existing Lightning Lane reservations', 'yes', 'yes'],
  ['Lightning Lane alerts', 'no', 'pass', 'Including before arrival, if your pass starts early'],
  ['Lightning Lane Multi Pass management', 'no', 'pass', 'Dart can book, replace, and reschedule selections'],
  ['In-Trip'],
  ['Live waits, walking routes, rain timing, directions', 'no', 'pass'],
  ['Plan changes and heads-ups', 'no', 'pass'],
  ['Resort and rest-day help', 'no', 'pass'],
];
const cell = (v: Cell) => v === 'yes' ? <span className="yes">✓ Included</span> : v === 'pass' ? <span className="pass">✓ With a pass</span> : <span className="no">—</span>;

const trip = passById('trip');

const QUICK_FAQS: [string, string][] = [
  ['Can I buy a pass now?', `Yes. ${PASS_SALE_STATUS} ${PASS_TERMS} ${BETA_TRIP_PASS}`],
  ['Is the beta Trip Pass really free?', 'Yes. Accept the Beta Test Agreement and we’ll email you a single-use code for a Trip Pass. Redeem it in Dart, then choose when it starts. Joining our email list on its own doesn’t add a pass.'],
  ['What does the Trip Pass cover?', `${trip.covers}, rest days included, for a ${PARTY_LABEL}.`],
  ['How big a party does a pass cover?', `Every pass covers a party of up to ${PARTY_MAX}, for one price. Need more? Email us.`],
  ['Do I need a My Disney Experience account?', 'Yes. Dart works alongside My Disney Experience and connects through Friends & Family to see your party and plans.'],
];

export default function PricingPageClient({ source = 'pricing-direct', initialInterest = '' }: { source?: string; initialInterest?: string }) {
  return (
    <div className="p5">
      <header className="page-header">
        <div className="container">
          <div className="eyebrow">Pricing</div>
          <h1 style={{ marginTop: 12 }}>One price covers your whole party.</h1>
          <p className="lead" style={{ marginTop: 18 }}>
            Planning with Dart is free. A pass adds In-Trip help for a park day, a whole trip, or a year, and it costs the
            same for two people as for {PARTY_MAX}. {PASS_SALE_STATUS} {BETA_TRIP_PASS}
          </p>
        </div>
      </header>

      <FreeBand title="Planning is free, right up until your trip starts." items={FREE_ITEMS}>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
          <StartLink intent="plan" source="pricing-free" className="btn h5-btn-cream btn-large" />
          <a href={alertHref('pricing-free')} className="prose-link h5-link-cream">Create a free alert →</a>
        </div>
      </FreeBand>

      <section className="section-tight" id="beta" style={{ paddingTop: 56 }}>
        <div className="container">
          <div className="beta-panel">
            <div>
              <Access kind="beta">Public beta</Access>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 14 }}>A free Trip Pass for everyone in the beta.</h2>
              <p style={{ color: 'var(--ink-2)', fontSize: 16.5, lineHeight: 1.6, marginBottom: 14 }}>
                While we’re in public beta, anyone can use Dart’s In-Trip help for a whole trip at no cost. We’re offering
                it because Dart needs real families on real park days before launch, and what you run into helps us make
                it better.
              </p>
              <p style={{ color: 'var(--ink-2)', fontSize: 15, lineHeight: 1.6, marginBottom: 22 }}>
                The free Trip Pass is a temporary beta offer. Every pass, the Trip Pass included, is also on sale now at
                the prices below.
              </p>
              <StartLink intent="beta" source="pricing-beta" />
              <p style={{ fontSize: 14, marginTop: 14 }}>
                <Link href="/beta-agreement" className="prose-link">Read the Beta Test Agreement →</Link>
              </p>
            </div>
            <div className="p5-beta-right">
              <ol className="beta-steps">
                {BETA_STEPS.map((s) => <li key={s.title}><div><strong>{s.title}</strong><span>{s.body}</span></div></li>)}
              </ol>
              <div className="p5-pair p5-pair-tight">
                <Phone shot="11-pass-code-redeemed" size="xs" alt="Redeeming a beta Trip Pass code in Dart" />
                <Phone shot="12-pass-activation" size="xs" alt="Choosing when a Trip Pass starts" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="passes" style={{ paddingTop: 48, paddingBottom: 48 }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 18, marginBottom: 28 }}>
            <h2 className="h-section" style={{ margin: 0 }}>The passes.</h2>
            <p style={{ color: 'var(--ink-2)', fontSize: 15 }}>Every price covers a {PARTY_LABEL}.</p>
          </div>
          <div className="pricing-cards">
            {PASSES.map((p) => {
              const [Icon, tint] = ICONS[p.id];
              return (
                <div key={p.id} className={`pcard${p.id === 'trip' ? ' featured' : ''}`}>
                  {p.id === 'trip' && <span className="pcard-flag">Free during beta</span>}
                  <div className="pcard-head"><IconBadge icon={Icon} tint={tint} size={44} /><div><div className="pcard-eyebrow">{p.eyebrow}</div><h3 className="pcard-name">{p.name}</h3></div></div>
                  <p className="pcard-body">{p.body}</p>
                  <div className="pcard-price"><span className="pcard-price-amount">${p.price}</span><span className="pcard-price-unit">/ {p.unit} · {PARTY_LABEL}</span></div>
                  <ul className="pcard-list">{p.list.map((l) => <li key={l}>{l}</li>)}</ul>
                  <a href={buyHref(p.id, 'pricing-card')} className="btn btn-primary pcard-cta">{buyLabel(p)} →</a>
                  {p.id === 'trip'
                    ? <StartLink intent="beta" source="pricing-card-trip" className="prose-link pcard-alt" label="Or get it free during the beta" />
                    : <span className="pcard-alt pcard-alt-spacer" aria-hidden="true">&nbsp;</span>}
                </div>
              );
            })}
          </div>
          <p className="muted" style={{ marginTop: 22, fontSize: 14, textAlign: 'center' }}>
            {PRICE_PROMISE} Every pass includes everything Dart does In-Trip, with no separate dining add-on. {PASS_TERMS}{' '}
            <Link href="/terms" className="prose-link">Terms of Service →</Link>
          </p>
        </div>
      </section>

      <section className="section section-cream" id="trip-pass" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: 'start' }}>
            <div>
              <div className="eyebrow">Trip Pass</div>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 18 }}>Made for a whole vacation, rest days included.</h2>
              <p className="lead" style={{ marginBottom: 16 }}>
                Most Disney vacations are 3 to 7 park days spread over a longer stay, with resort days, Disney Springs, and
                travel days mixed in. The Trip Pass covers up to 7 park days in a 15-day window, and Dart stays available
                on the days in between.
              </p>
              <Link href="/how-it-works#day" className="prose-link">See a full park day in How it works →</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {([
                ['Pre-Trip', 'free', 'Planning, your itinerary, and dining and experience alerts are free. No pass needed.'],
                ['Choose your start date', 'pass', 'Start with the trip, or a few days early if you want Dart booking Lightning Lanes when your window opens.'],
                ['Park days', 'pass', 'Live waits, Lightning Lane management, dining and experience alerts, and plan changes.'],
                ['Rest days', 'pass', 'Resort activities, Disney Springs, hotel dining, transportation, and getting ready for tomorrow.'],
              ] as const).map(([t, a, d]) => (
                <div key={t} className="card" style={{ padding: 20 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 6 }}><h3 className="h-card" style={{ fontSize: 19 }}>{t}</h3><Access kind={a} /></div>
                  <p style={{ fontSize: 14.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="compare">
        <div className="container-narrow">
          <div className="eyebrow">Free and pass, side by side</div>
          <h2 className="h-section" style={{ marginTop: 14, marginBottom: 24 }}>What’s free, and what a pass adds.</h2>
          <div style={{ overflowX: 'auto' }}>
            <table className="access-table">
              <thead><tr><th></th><th>Free</th><th>With a pass</th></tr></thead>
              <tbody>
                {ACCESS_ROWS.map((r) => r.length === 1
                  ? <tr key={r[0]} className="group"><th colSpan={3}>{r[0]}</th></tr>
                  : <tr key={r[0]}><th>{r[0]}{r[3] && <small>{r[3]}</small>}</th><td>{cell(r[1])}</td><td>{cell(r[2])}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ fontSize: 14, marginTop: 16 }}>
            You still buy Lightning Lane Multi Pass and Single Pass, book dining, and place mobile orders in My Disney
            Experience. <Link href="/how-it-works#responsibilities" className="prose-link">What Dart doesn’t do →</Link>
          </p>
        </div>
      </section>

      <section className="section section-deep" id="signup">
        <div className="container-narrow">
          <div className="eyebrow">Email updates</div>
          <h2 className="h-section" style={{ marginTop: 14, marginBottom: 14 }}>Get Dart news by email.</h2>
          <p className="lead" style={{ marginBottom: 32 }}>
            Tell us when you’re going. We’ll email you when there’s Dart news worth knowing.
            To start planning now, <Link href="/start?intent=plan&source=pricing-signup" style={{ color: 'var(--gold)' }}>plan with Dart for free</Link>.
          </p>
          <div className="card">
            <SignupForm source={source} initialInterest={initialInterest} />
          </div>
          <p className="muted" style={{ marginTop: 18, fontSize: 13 }}>
            We’ll only email you about Dart. You can unsubscribe at any time. Read our{' '}
            <Link href="/privacy" style={{ color: 'var(--gold)' }}>privacy policy</Link>.
          </p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container-narrow">
          <div className="eyebrow">Quick questions</div>
          <h2 className="h-section" style={{ marginTop: 14, marginBottom: 24 }}>Questions families ask before choosing.</h2>
          {QUICK_FAQS.map(([q, a]) => (
            <div key={q} style={{ paddingBottom: 18, marginBottom: 18, borderBottom: '1px solid var(--rule)' }}>
              <h3 className="serif-i" style={{ fontSize: 20, marginBottom: 6, color: 'var(--twilight)' }}>{q}</h3>
              <p style={{ color: 'var(--ink-2)', fontSize: 15.5, lineHeight: 1.6 }}>{a}</p>
            </div>
          ))}
          <Link href="/learn" className="prose-link">See the full FAQ →</Link>
        </div>
      </section>
    </div>
  );
}
