'use client';

import { useState } from 'react';
import NextImage from 'next/image';
import Link from 'next/link';
import { shotSrc } from '@/components/v5';
import { ALERT_DELIVERY, BETA_STEPS, CTA, alertHref, betaHref, registerHref } from '@/lib/site-facts';

export type StartIntent = 'plan' | 'dining' | 'beta';

type NextStep = { shot?: string; title: string; body: string };

const START: Record<StartIntent, {
  tab: string; title: string; lead: string; next: NextStep[]; fox: string;
  formTitle: string; formBody: string; button: string; href: (s: string) => string; help: string;
}> = {
  plan: {
    tab: 'Plan my trip',
    title: 'Start planning your trip, free.',
    lead: 'Ask questions, build each park day, and connect My Disney Experience to keep your reservations in one place. No pass needed before your trip.',
    next: [
      { shot: '02-setup-party', title: 'Introduce your party', body: 'Ages and heights, so Dart only suggests rides everyone can board.' },
      { shot: '03-setup-connect-mde', title: 'Connect My Disney Experience', body: 'A Friends & Family connection. Dart never sees your password or payment details.' },
      { shot: '07-plan-day-planning', title: 'Plan your first park day', body: 'Ask Dart anything, and what you decide goes on the schedule.' },
    ],
    fox: '/images/v5/dart-waving.webp',
    formTitle: 'Create your free account.',
    formBody: 'You’ll set up your account in Dart, on the web. It works on your phone too.',
    button: 'Start planning free',
    href: registerHref,
    help: 'Opens Dart. Planning is free.',
  },
  dining: {
    tab: 'Dining and experience alerts',
    title: 'Set your first alert, free.',
    lead: 'Free alerts start with a search, and you don’t need an account for it. Look up the restaurant or experience you want for your dates and party. If it’s full, set the alert and create your free account in the same step.',
    next: [
      { title: 'Search what’s open', body: 'Restaurants and experiences, sorted with the hardest to get first. No account needed.' },
      { title: 'Book it, or Alert me', body: 'Open times take you to My Disney Experience to reserve. Full? Tap Alert me.' },
      { title: 'Dart keeps watch', body: `Create your free account with that first alert. When something opens, Dart tells you ${ALERT_DELIVERY}.` },
    ],
    fox: '/images/v5/hiw-5-small.webp',
    formTitle: 'Start with a search.',
    formBody: 'See what’s open at the tables and experiences you want. You’ll only make an account if you set an alert.',
    button: `${CTA.dining}`,
    href: alertHref,
    help: 'Opens the Dart search page. Alerts are free before your trip.',
  },
  beta: {
    tab: 'Free Trip Pass',
    title: 'Get your free beta Trip Pass.',
    lead: 'Dart is in public beta, and everyone is eligible for a free Trip Pass. Here’s how it works.',
    next: [
      ...BETA_STEPS.slice(0, 2).map((s) => ({ title: s.title, body: s.body })),
      { shot: '11-pass-code-redeemed', title: BETA_STEPS[2].title, body: BETA_STEPS[2].body },
      { shot: '12-pass-activation', title: BETA_STEPS[3].title, body: BETA_STEPS[3].body },
    ],
    fox: '/images/v5/dart-celebrating.webp',
    formTitle: 'Read the agreement and get your code.',
    formBody: 'You’ll read and accept the Beta Test Agreement in Dart, then we email your code.',
    button: 'Get my beta code',
    href: betaHref,
    help: 'Opens the Dart beta page.',
  },
};

export default function StartTabs({ initialIntent, source }: { initialIntent: StartIntent; source: string }) {
  const [intent, setIntent] = useState<StartIntent>(initialIntent);
  const c = START[intent];

  return (
    <div className="p5">
      <header className="page-header" style={{ paddingBottom: 28 }}>
        <div className="container">
          <div className="eyebrow">Plan with Dart · Public beta</div>
          <h1 style={{ marginTop: 12 }}>{c.title}</h1>
          <div className="intent-tabs" role="tablist" aria-label="What would you like to do?" style={{ marginTop: 24, marginBottom: 0 }}>
            {(Object.keys(START) as StartIntent[]).map((id) => (
              <button key={id} role="tab" aria-selected={intent === id} className={intent === id ? 'active' : ''} onClick={() => setIntent(id)}>
                {START[id].tab}
              </button>
            ))}
          </div>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <div className="start-shell p5-start">
            <div>
              <p className="lead" style={{ marginBottom: 28 }}>{c.lead}</p>
              <div className="eyebrow" style={{ marginBottom: 16 }}>What happens next</div>
              <ol className={`p5-next n${c.next.length}`}>
                {c.next.map((s, i) => (
                  <li key={s.title} className={s.shot ? '' : 'noshot'}>
                    {s.shot
                      ? <div className="st-phone p5-phone p5-xs"><div className="st-phone-screen"><NextImage className="on" src={shotSrc(s.shot)} alt={s.title} width={580} height={1257} sizes="120px" /></div></div>
                      : <span className="p5-next-n">{i + 1}</span>}
                    <div><strong>{s.title}</strong><span>{s.body}</span></div>
                  </li>
                ))}
              </ol>
              {intent !== 'beta' && (
                <p style={{ fontSize: 14.5, color: 'var(--ink-2)', lineHeight: 1.6, marginTop: 24 }}>
                  Want help in the parks too?{' '}
                  <button type="button" className="prose-link" onClick={() => setIntent('beta')}>Get a free beta Trip Pass →</button>
                </p>
              )}
            </div>
            <div className="form-card p5-form">
              <NextImage className="p5-form-fox" src={c.fox} alt="" width={84} height={84} />
              <h2 className="serif-i" style={{ fontSize: 26, color: 'var(--twilight)', marginBottom: 10 }}>{c.formTitle}</h2>
              <p style={{ fontSize: 15.5, color: 'var(--ink-2)', lineHeight: 1.6, marginBottom: 20 }}>{c.formBody}</p>
              <a href={c.href(source)} className="btn btn-primary btn-large" style={{ width: '100%', justifyContent: 'center' }}>{c.button} →</a>
              <p className="form-help" style={{ marginTop: 14 }}>
                {c.help} By continuing you agree to our <Link href="/terms" className="prose-link">Terms</Link> and{' '}
                <Link href="/privacy" className="prose-link">Privacy Policy</Link>. Partner inquiries:{' '}
                <Link href="/partnerships" className="prose-link">Partnerships</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
