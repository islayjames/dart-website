import type { ReactNode } from 'react';
import NextImage from 'next/image';
import Link from 'next/link';
import { ALERT_WAYS, COMING_SOON, CTA, alertHref } from '@/lib/site-facts';

/** Product screens are stored at 580 px wide (2x the largest phone frame). */
const SHOT_W = 580;
const SHOT_H = 1257;

export const shotSrc = (shot: string) => `/images/v5/shots/${shot}.webp`;

export function Access({ kind = 'free', children }: { kind?: 'free' | 'pass' | 'beta'; children?: ReactNode }) {
  return (
    <span className={`access access-${kind}`}>
      {children || (kind === 'free' ? 'Free' : kind === 'pass' ? 'With a pass' : 'Public beta')}
    </span>
  );
}

/** One real product screen in a phone frame. */
export function Phone({
  shot, alt = '', size = 'md', tilt = 0, crop = false, priority = false,
}: { shot: string; alt?: string; size?: 'xs' | 'sm' | 'md' | 'lg'; tilt?: number; crop?: boolean; priority?: boolean }) {
  return (
    <div
      className={`st-phone p5-phone p5-${size}${crop ? ' p5-crop' : ''}`}
      style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}
    >
      <div className="st-phone-screen">
        <NextImage
          className="on"
          src={shotSrc(shot)}
          alt={alt}
          width={SHOT_W}
          height={SHOT_H}
          sizes="(max-width: 720px) 120px, 290px"
          priority={priority}
        />
      </div>
    </div>
  );
}

export type Step = { shot: string; title: string; body: string; crop?: boolean };

export function PhoneSteps({ steps }: { steps: readonly Step[] }) {
  return (
    <ol className="p5-steps">
      {steps.map((s, i) => (
        <li key={s.shot}>
          <Phone shot={s.shot} size="sm" alt={s.title} crop={s.crop} />
          <div className="p5-step-n">{String(i + 1).padStart(2, '0')}</div>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

type Intent = 'plan' | 'dining' | 'beta';

/** Intent CTAs: free alerts open the Dart search page; planning and the beta go through /start. */
export function StartLink({
  intent, source, className = 'btn btn-primary', label, arrow = true,
}: { intent: Intent; source: string; className?: string; label?: string; arrow?: boolean }) {
  const text = `${label ?? CTA[intent]}${arrow ? ' →' : ''}`;
  if (intent === 'dining') return <a href={alertHref(source)} className={className}>{text}</a>;
  return <Link href={`/start?intent=${intent}&source=${source}`} className={className}>{text}</Link>;
}

export function FreeBand({ title, items, children }: { title: string; items: readonly [string, string][]; children: ReactNode }) {
  return (
    <section className="h5-free">
      <div className="container">
        <div className="h5-free-grid">
          <div>
            <div className="eyebrow">Pre-Trip · Free</div>
            <h2>{title}</h2>
            {children}
          </div>
          <ul className="h5-free-list">
            {items.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function AlertWays({ title = 'How you’ll hear about it' }: { title?: string }) {
  return (
    <div className="alert-ways">
      <div className="alert-ways-k">{title}</div>
      <ul>
        {ALERT_WAYS.map((w) => (
          <li key={w.title} className={w.tag ? 'best' : ''}>
            <strong>{w.title}{w.tag && <span className="aw-tag">{w.tag}</span>}</strong>
            <span>{w.body}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export type Exchange = { from: 'user' | 'dart'; eyebrow?: string; text: ReactNode };

export function ChatVignette({ meta, exchanges }: { meta?: string; exchanges: Exchange[] }) {
  return (
    <div className="chat-vignette">
      {meta && <div className="chat-meta">{meta}</div>}
      {exchanges.map((ex, i) => (
        <div key={i} className={`chat-bubble ${ex.from}`}>
          {ex.eyebrow && <div className="bubble-eyebrow">{ex.eyebrow}</div>}
          <div>{ex.text}</div>
        </div>
      ))}
    </div>
  );
}

export function LimitCards({ items }: { items: readonly [string, string][] }) {
  return (
    <div className="grid-2" style={{ gap: 16 }}>
      {items.map(([t, b]) => (
        <div key={t} className="card" style={{ padding: 22 }}>
          <h3 className="serif-i" style={{ fontSize: 18, marginBottom: 6, color: 'var(--twilight)' }}>{t}</h3>
          <p style={{ fontSize: 14.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>{b}</p>
        </div>
      ))}
    </div>
  );
}

export function ComingSoon({ intro }: { intro?: string }) {
  return (
    <div className="coming-soon">
      <h3>Coming soon</h3>
      {intro && <p style={{ fontSize: 15, color: 'var(--ink-2)', marginBottom: 8 }}>{intro}</p>}
      <ul>{COMING_SOON.map((c) => <li key={c.title}><strong>{c.title}.</strong> {c.body}</li>)}</ul>
    </div>
  );
}

export function FinalFox({ src, alt = '' }: { src: string; alt?: string }) {
  return <NextImage className="h5-final-fox" src={src} alt={alt} width={200} height={200} sizes="120px" />;
}
