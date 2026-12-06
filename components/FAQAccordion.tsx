'use client';

import { useState } from 'react';
import { FAQ_GROUPS } from '@/lib/faq-data';

/**
 * FAQAccordion — grouped, accessible accordion for /learn. The first question is open by default;
 * clicking a question toggles it.
 */
export default function FAQAccordion() {
  const [open, setOpen] = useState<string | null>(FAQ_GROUPS[0].entries[0][0]);

  return (
    <div>
      <nav className="faq-nav" aria-label="FAQ topics">
        {FAQ_GROUPS.map((g) => <a key={g.id} className="chip" href={`#faq-${g.id}`}>{g.label}</a>)}
      </nav>
      {FAQ_GROUPS.map((g) => (
        <div key={g.id} id={`faq-${g.id}`} className="faq-group">
          <h2 className="faq-group-title">{g.label}</h2>
          {g.entries.map(([question, answer], i) => {
            const isOpen = open === question;
            const headingId = `faq-q-${g.id}-${i}`;
            const panelId = `faq-a-${g.id}-${i}`;
            return (
              <div key={question} className={`faq-item${isOpen ? ' open' : ''}`}>
                <div
                  className="faq-q"
                  onClick={() => setOpen(isOpen ? null : question)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  id={headingId}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setOpen(isOpen ? null : question);
                    }
                  }}
                >
                  <h3>{question}</h3>
                  <span className="faq-icon" aria-hidden="true">+</span>
                </div>
                <div className="faq-a" id={panelId} role="region" aria-labelledby={headingId}>
                  <p>{answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
