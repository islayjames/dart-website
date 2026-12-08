import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { CONTACT_EMAIL } from '@/lib/site-facts';
import { LEGAL_DOCS, parseLegalMarkdown, type Inline, type LegalDocId } from '@/lib/legal-markdown';

const SITE = 'https://heydart.com';

/** Reads the approved text at build time; the page is static. */
export function loadLegalDoc(id: LegalDocId) {
  return parseLegalMarkdown(readFileSync(join(process.cwd(), 'content/legal', LEGAL_DOCS[id].file), 'utf8'));
}

export function legalMetadata(id: LegalDocId, description: string): Metadata {
  const { title } = loadLegalDoc(id);
  const url = `${SITE}${LEGAL_DOCS[id].path}`;
  return {
    title: `${title} | HeyDart`,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | HeyDart`, description, url },
  };
}

/** The contact email becomes a mail link; the words stay exactly as written. */
function Runs({ runs }: { runs: Inline[] }) {
  return runs.map((r, i) => {
    const parts = r.text.split(CONTACT_EMAIL);
    const body = parts.flatMap((p, j) => (j === 0 ? [p] : [<a key={`m${j}`} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, p]));
    return r.bold ? <strong key={i}>{body}</strong> : <span key={i}>{body}</span>;
  });
}

/** One owner-approved legal document, verbatim, in the site's own typography. */
export default function LegalDocument({ id }: { id: LegalDocId }) {
  const doc = loadLegalDoc(id);
  const url = `${SITE}${LEGAL_DOCS[id].path}`;
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: doc.title, item: url },
    ],
  };
  const others = (Object.keys(LEGAL_DOCS) as LegalDocId[]).filter((k) => k !== id);
  const names: Record<LegalDocId, string> = { privacy: 'Privacy Policy', terms: 'Terms of Service', beta: 'Beta Test Agreement' };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PageHeader eyebrow="Legal" title={doc.title} />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container-narrow">
          <article className="legal-doc">
            {doc.blocks.map((b, i) => {
              if (b.type === 'heading') return <h2 key={i} id={b.id}>{b.text}</h2>;
              if (b.type === 'list') return <ul key={i}>{b.items.map((item, j) => <li key={j}><Runs runs={item} /></li>)}</ul>;
              if (b.type === 'table') {
                return (
                  <div key={i} className="legal-table-scroll" tabIndex={0} role="region" aria-label="Table">
                    <table>
                      <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                      <tbody>{b.rows.map((r) => <tr key={r[0]}>{r.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                );
              }
              return (
                <p key={i}>
                  {b.lines.map((line, j) => <span key={j}>{j > 0 && <br />}<Runs runs={line} /></span>)}
                </p>
              );
            })}
          </article>
          <p className="legal-foot">
            <Link href="/">← Back to home</Link>
            {others.map((k) => <span key={k}>{' · '}<Link href={LEGAL_DOCS[k].path}>{names[k]}</Link></span>)}
          </p>
        </div>
      </section>
    </div>
  );
}
