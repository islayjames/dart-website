import type { ReactNode } from 'react';
import { Access, Phone } from '@/components/v5';

/** Product-page hero: copy on the left, one real screen on the right that overlaps the next section. */
export default function ProductHero({
  eyebrow, access, title, lead, shot, shotAlt, children,
}: { eyebrow: string; access: 'free' | 'pass'; title: ReactNode; lead: ReactNode; shot: string; shotAlt: string; children?: ReactNode }) {
  return (
    <header className="page-header p5-phero">
      <div className="container">
        <div className="p5-phero-grid">
          <div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}><div className="eyebrow">{eyebrow}</div><Access kind={access} /></div>
            <h1 style={{ marginTop: 12 }}>{title}</h1>
            <p className="lead" style={{ marginTop: 18 }}>{lead}</p>
            {children && <div className="hero-ctas" style={{ marginTop: 26 }}>{children}</div>}
          </div>
          <div className="p5-phero-phone"><Phone shot={shot} size="md" tilt={3} alt={shotAlt} priority /></div>
        </div>
      </div>
    </header>
  );
}

export function PhaseCards({ items }: { items: [string, 'free' | 'pass', string, string][] }) {
  return (
    <div className="p5-phase">
      {items.map(([phase, access, title, body]) => (
        <div key={phase} className={`p5-phase-card ${access}`}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}><span className="p5-phase-k">{phase}</span><Access kind={access} /></div>
          <h3>{title}</h3><p>{body}</p>
        </div>
      ))}
    </div>
  );
}
