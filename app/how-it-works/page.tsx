import type { Metadata } from 'next';
import NextImage from 'next/image';
import Link from 'next/link';
import { Access, ChatVignette, ComingSoon, FinalFox, Phone, PhoneSteps, StartLink, type Exchange, type Step } from '@/components/v5';
import { ALERT_DELIVERY, BETA_STEPS, BETA_TRIP_PASS } from '@/lib/site-facts';

const title = 'How Dart works: free Disney World planning, then help in the parks';
const description =
  'Set up your party, plan each Walt Disney World park day for free, and set dining and experience alerts. Add a pass for Lightning Lane management and help during the trip.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://heydart.com/how-it-works' },
  openGraph: { title, description, url: 'https://heydart.com/how-it-works', images: [{ url: '/images/v5/dart-logo-512.png', alt: 'HeyDart logo mark' }] },
  twitter: { title, description, images: ['/images/v5/dart-logo-512.png'] },
};

/** The visible getting-started steps. The HowTo structured data below is built from this list. */
const SETUP: (Step & { n: string })[] = [
  { n: '01', shot: '01-chat-welcome', title: 'Tell Dart what you’d like to plan', body: 'Start with a question, a dining or experience alert, or your ride priorities. There’s no long form to fill out first.', crop: true },
  { n: '02', shot: '02-setup-party', title: 'Introduce your party', body: 'Add everyone coming along, with ages and heights, so Dart only suggests rides they can board.' },
  { n: '03', shot: '03-setup-connect-mde', title: 'Connect My Disney Experience', body: 'A Friends & Family connection lets Dart see your party and the reservations you’ve already made. It never sees your password or payment details.' },
  { n: '04', shot: '08-trip-calendar', title: 'See the whole trip', body: 'Every park day, rest day, and reservation in one calendar, so you can see how the week fits together.' },
];

const PRE: Step[] = [
  { shot: '07-plan-day-planning', title: 'Each day on one schedule', body: 'Appointments, meals, and shows, with who’s going to each. Rides can wait until you’re in the park. Change your mind and the day updates.' },
  { shot: '05-alert-dining-detail', title: 'Your alerts in one list', body: 'Every table and appointment Dart is watching for you, with the day, the window, and who it’s for.' },
  { shot: '25-chat-bbb-booked', title: 'When it’s open, book it', body: 'Dart checks availability for the day you’re planning and shows you the time with a Book button.', crop: true },
];

const IN: Step[] = [
  { shot: '13-plan-day-live', title: 'Today, as it’s happening', body: 'Your schedule with live waits, return windows, and what’s next. This is the screen most families keep open.' },
  { shot: '14-alert-dining-fired', title: 'Your alerts keep running', body: 'The table you’ve been hoping for opens up, with a Book button right in the chat.', crop: true },
  { shot: '16-plan-ll-booked-tapin', title: 'Lightning Lanes, taken care of', body: 'When you scan in at one ride, Dart books the next ride you set an alert for, and it shows up on today’s plan.' },
  { shot: '17-chat-ll-moved', title: 'Ask for a better time', body: 'Want a ride earlier? Ask once. Dart keeps looking and makes the switch when a better return time opens.', crop: true },
];

const VIGNETTES: [string, Exchange[]][] = [
  ['Pre-Trip · Experience availability', [
    { from: 'user', text: 'Any chance of a Savi’s Workshop slot for Jake on our Hollywood Studios day?' },
    { from: 'dart', eyebrow: 'Dart', text: 'Nothing open on Thursday the 12th right now. Savi’s releases cancellations in ones and twos, mostly in the week before. I’ve set an alert for Thursday, any time after 10:00 AM, for 1 builder plus 1 guest. If a slot opens you’ll get a Book button here. One thing to know: the builder has to be the one holding the reservation.' },
  ]],
  ['In-Trip · Lightning Lane monitoring', [
    { from: 'dart', eyebrow: 'Dart · 11:40 AM', text: 'Your Seven Dwarfs Mine Train return is 4:15–5:15, right over Theo’s nap. A 1:20–2:20 window just opened. Want me to take it? You’d be coming from Pecos Bill, about a 6-minute walk, and it keeps the nap clear.' },
    { from: 'user', text: 'Yes, take it' },
    { from: 'dart', eyebrow: 'Dart', text: 'Done. Seven Dwarfs Mine Train, 1:20–2:20 PM, all four of you. Your next Multi Pass selection opens when you tap in.' },
  ]],
  ['In-Trip · Live waits', [
    { from: 'user', text: 'We’re hungry and Jake wants Slinky Dog. Which first?' },
    { from: 'dart', eyebrow: 'Dart', text: 'Eat first. Slinky Dog is 75 minutes standby right now and usually drops to around 45 after 2:00. Woody’s Lunch Box is a short walk from where you are. Then Slinky.' },
  ]],
  ['In-Trip · Rain timing', [
    { from: 'user', text: 'Is it going to rain before our Safari?' },
    { from: 'dart', eyebrow: 'Dart · 2:05 PM', text: 'Rain is likely at Animal Kingdom from about 2:40, for around 35 minutes. Your Kilimanjaro Safaris return window is 2:30–3:30, so if you head over now you’ll likely ride before it starts. If not, Festival of the Lion King at 3:00 is indoors and a 4-minute walk from the Safaris exit.' },
  ]],
  ['In-Trip · Directions that fit the moment', [
    { from: 'user', text: 'Fastest way from Frontierland to Tomorrowland with the stroller?' },
    { from: 'dart', eyebrow: 'Dart', text: 'Go through the castle, not around the hub. Frontierland → Liberty Square → the castle’s side walkway → Tomorrowland bridge. About 9 minutes at stroller pace, and the hub is closed off for the 3:00 parade right now, so the main loop would add 10. You’ll pass restrooms by Cosmic Ray’s on the way in.' },
  ]],
  ['Rest day · At the resort', [
    { from: 'user', text: 'We’re staying at the resort today. Anything low-key for this afternoon?' },
    { from: 'dart', eyebrow: 'Dart', text: <>After yesterday, the pool is the easy win. If you’d like one outing, Disney Springs is a short bus ride from your resort, and it’s cooler after 4:00. Tomorrow’s <strong>8:30 AM</strong> start for Hollywood Studios is still on, so I’d plan to be back by 8:00.</> },
  ]],
];

const DAY: [string, string, string][] = [
  ['8:55 AM', 'Thursday’s plan', 'Peter Pan’s Flight at 10:30 and Big Thunder Mountain Railroad at 2:30, with Theo’s nap from 2:00 to 3:30. The Be Our Guest dining alert from before the trip is still running.'],
  ['9:40 AM', 'An earlier Peter Pan’s Flight', 'The family is already in Fantasyland, and Mom asked for something earlier, before 11. A 9:55 return time opens, so Dart moves the selection and lets her know.'],
  ['1:40 PM', 'Storms move in early', 'Mom asks Dart about the weather. Rain and lightning are expected from about 2:15 to 3:15, and Big Thunder is outdoors, so she asks Dart to move it. Dart moves Big Thunder to 4:05, after the nap.'],
  ['5:20 PM', 'The table they were waiting for', 'Be Our Guest shows a 6:45 PM table for four. Mom taps Book, and Dart suggests leaving Frontierland by 6:30 for the walk over.'],
];

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to start planning a Walt Disney World trip with Dart',
  step: SETUP.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.body })),
};

export default function HowItWorksPage() {
  return (
    <div className="p5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      <section className="hero starlit p5-hero">
        <div className="container">
          <div className="p5-hero-grid">
            <div>
              <div className="eyebrow" style={{ color: 'var(--gold)' }}>How Dart works</div>
              <h1>From the first plan<br /><span className="alt">to the last firework.</span></h1>
              <p className="lead">
                Before your trip, Dart is a free planning companion. Ask questions, build each park day, and keep your
                reservations in one place. Once you’re at Walt Disney World, a pass lets Dart keep an eye on the day and
                take care of your Lightning Lanes.
              </p>
              <div className="hero-ctas">
                <StartLink intent="plan" source="how-it-works-hero" className="btn btn-primary btn-large" />
              </div>
              <div className="p5-jump">
                <a href="#pre-trip" className="p5-jump-link"><strong>Pre-Trip</strong><span>Free</span></a>
                <a href="#in-trip" className="p5-jump-link"><strong>In-Trip</strong><span>With a pass</span></a>
              </div>
            </div>
            <div className="p5-hero-phones">
              <Phone shot="13-plan-day-live" size="lg" tilt={-4} alt="Today’s plan in Dart with live waits" priority />
              <Phone shot="05-alert-dining-detail" size="md" tilt={5} alt="Dining and experience alerts in Dart" priority />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="setup">
        <div className="container">
          <div className="p5-head">
            <div className="eyebrow">Getting started</div>
            <h2 className="h-section">Your first evening with Dart.</h2>
            <p className="lead">Setting up is free and takes a few minutes. Most families start with one park day or one restaurant they’re hoping for.</p>
          </div>
          <PhoneSteps steps={SETUP} />
        </div>
      </section>

      <section className="section section-cream p5-band-teal" id="pre-trip">
        <div className="container">
          <div className="p5-split">
            <div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}><div className="eyebrow" style={{ color: 'var(--teal)' }}>Pre-Trip</div><Access kind="free" /></div>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 16 }}>Plan every park day together.</h2>
              <p className="lead" style={{ marginBottom: 18 }}>
                Talk to Dart the way you’d talk to a friend who knows the parks. Everything you settle on goes into your
                plan, and you can keep changing it right up until you leave.
              </p>
              <ul className="check-list free">
                <li>Answers about parks, dining, and getting around, shaped for your party</li>
                <li>A day-by-day plan you can keep refining</li>
                <li>Your existing dining and Lightning Lane reservations from My Disney Experience</li>
                <li>Dining and experience alerts for the tables and appointments you want, {ALERT_DELIVERY}</li>
              </ul>
            </div>
            <NextImage className="p5-art" src="/images/v5/hiw-4.webp" alt="Dart the fox walking through a colorful, invented park promenade" width={840} height={840} sizes="(max-width: 880px) 320px, 420px" />
          </div>
          <div className="p5-trio">
            {PRE.map((s) => (
              <figure key={s.shot}><Phone shot={s.shot} size="sm" alt={s.title} crop={s.crop} /><figcaption><strong>{s.title}</strong><span>{s.body}</span></figcaption></figure>
            ))}
          </div>
          <div className="eyebrow" style={{ color: 'var(--teal)', margin: '56px 0 10px' }}>Questions Dart can answer</div>
          <p className="lead" style={{ maxWidth: 680, marginBottom: 24 }}>
            Dart knows what’s open, what the wait is, where you’re standing, and what’s already on your plan. Here’s what
            that sounds like before and during a trip.
          </p>
          <div className="grid-2" style={{ gap: 20 }}>
            {VIGNETTES.map(([m, ex]) => <ChatVignette key={m} meta={m} exchanges={ex} />)}
          </div>
        </div>
      </section>

      <section className="section p5-band-gold" id="pass">
        <div className="container">
          <div className="p5-split p5-split-rev">
            <div>
              <Access kind="beta">Public beta</Access>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 16 }}>Turning on a pass.</h2>
              <p className="lead" style={{ marginBottom: 16 }}>
                A pass is what lets Dart help during the trip. {BETA_TRIP_PASS}
              </p>
              <ol className="beta-steps" style={{ marginBottom: 24 }}>
                {BETA_STEPS.map((s) => <li key={s.title}><div><strong>{s.title}</strong><span>{s.body}</span></div></li>)}
              </ol>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
                <StartLink intent="beta" source="how-it-works-pass" className="btn btn-primary" />
                <Link href="/pricing#beta" className="prose-link">How the beta works →</Link>
              </div>
            </div>
            <div className="p5-pair">
              <figure><Phone shot="11-pass-code-redeemed" size="sm" alt="Redeeming a beta Trip Pass code in Dart" /><figcaption>Redeem your code</figcaption></figure>
              <figure><Phone shot="12-pass-activation" size="sm" alt="Choosing when a Trip Pass starts" /><figcaption>Choose when it starts</figcaption></figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-twilight" id="in-trip">
        <div className="container">
          <div className="p5-head">
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}><div className="eyebrow">In-Trip</div><Access kind="pass" /></div>
            <h2 className="h-section">Dart keeps an eye on the day, so you can enjoy it.</h2>
            <p className="lead">
              With a pass, Dart watches dining availability and Lightning Lane return times against your plan, and answers
              questions about waits, walking routes, and rain as the day goes. When a table opens or a better return time
              comes up, Dart tells you, and makes the Lightning Lane changes you’ve asked for.
            </p>
          </div>
          <div className="p5-quad">
            {IN.map((s) => (
              <figure key={s.shot}><Phone shot={s.shot} size="sm" alt={s.title} crop={s.crop} /><figcaption><strong>{s.title}</strong><span>{s.body}</span></figcaption></figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="day">
        <div className="container">
          <div className="p5-split">
            <div>
              <div className="eyebrow">A full park day</div>
              <h2 className="h-section" style={{ marginTop: 14, marginBottom: 14 }}>Thursday at Magic Kingdom with a toddler.</h2>
              <p className="lead" style={{ marginBottom: 32 }}>Here’s how one family of four’s day goes, from the morning plan to dinner.</p>
              <div className="day-log">
                {DAY.map(([t, h, d]) => (
                  <div key={t} className="day-entry">
                    <div className="day-time">{t}</div>
                    <div className="day-body"><h3 className="h-card" style={{ fontSize: 20 }}>{h}</h3><p className="day-change">{d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="p5-sticky">
              <NextImage className="p5-art" src="/images/v5/home-spot-2.webp" alt="Dart the fox reading a folded park map in an invented park promenade" width={840} height={840} sizes="(max-width: 880px) 320px, 420px" />
            </div>
          </div>
          <div className="grid-2" style={{ gap: 20, marginTop: 40 }}>
            <div className="card" style={{ padding: 26 }}>
              <h3 className="h-card" style={{ marginBottom: 12 }}>Dining help during the trip</h3>
              <ul className="check-list">
                <li>Dining and experience alerts you set before the trip keep running, {ALERT_DELIVERY}.</li>
                <li>When a table opens, you book it in My Disney Experience from the Book button.</li>
              </ul>
              <ComingSoon />
            </div>
            <div className="card" style={{ padding: 26 }}>
              <h3 className="h-card" style={{ marginBottom: 12 }}>Getting around</h3>
              <ul className="check-list">
                <li>Walking routes, including stroller and ECV routes.</li>
                <li>Monorail, Skyliner, boats, and buses, with a time to leave.</li>
                <li>The ride back to your resort at the end of the day.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-deep" id="responsibilities">
        <div className="container">
          <div className="eyebrow">What you still do</div>
          <h2 className="h-section" style={{ marginTop: 14, marginBottom: 32, maxWidth: 720 }}>A few things stay with you and My Disney Experience.</h2>
          <div className="grid-3" style={{ gap: 18 }}>
            {[
              ['Buying Lightning Lane', 'You purchase Multi Pass and any Single Pass in My Disney Experience. Once you own Multi Pass, Dart can book, replace, and reschedule selections for you.'],
              ['Booking dining', `Dart tells you when a table opens, ${ALERT_DELIVERY}, and gives you a Book button. An alert doesn’t hold the table.`],
              ['Placing mobile orders', 'Dart doesn’t place mobile orders. You order in My Disney Experience.'],
              ['Virtual Queues', 'Dart doesn’t join Virtual Queues.'],
              ['My Disney Experience', 'Dart works alongside it, connected through Friends & Family. It doesn’t replace it.'],
              ['Walt Disney World only', 'Dart doesn’t support Disneyland.'],
            ].map(([t, b]) => (
              <div key={t} className="card" style={{ padding: 22 }}>
                <h3 className="serif-i" style={{ fontSize: 19, marginBottom: 6, color: 'var(--gold)' }}>{t}</h3>
                <p style={{ color: 'var(--cream-2)', fontSize: 14.5 }}>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container-narrow" style={{ textAlign: 'center' }}>
          <FinalFox src="/images/v5/dart-waving.webp" />
          <h2 className="h-display" style={{ marginBottom: 16 }}>Start planning tonight.</h2>
          <p className="lead" style={{ margin: '0 auto 28px' }}>Planning is free, dining and experience alerts included. Turn on a pass when you want help in the parks.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <StartLink intent="plan" source="how-it-works-final" className="btn btn-primary btn-large" />
          </div>
        </div>
      </section>
    </div>
  );
}
