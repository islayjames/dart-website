/**
 * The owner-approved legal texts (content/legal/*.md) are kept verbatim as Markdown and turned
 * into blocks here, so the pages never retype them. Only the Markdown these documents use is
 * supported: one `#` title, `##` headings, paragraphs (a line break inside one is kept),
 * `-` lists, pipe tables and `**bold**`. Anything else stays as plain paragraph text.
 */

/** A run of inline text: plain or bold. */
export type Inline = { text: string; bold?: boolean };

export type LegalBlock =
  | { type: 'heading'; text: string; id: string }
  | { type: 'paragraph'; lines: Inline[][] }
  | { type: 'list'; items: Inline[][] }
  | { type: 'table'; head: string[]; rows: string[][] };

export interface LegalDocument {
  title: string;
  blocks: LegalBlock[];
}

/** `**bold**` runs; any other character is plain text. */
export function parseInline(text: string): Inline[] {
  const out: Inline[] = [];
  const re = /\*\*(.+?)\*\*/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) out.push({ text: text.slice(last, m.index) });
    out.push({ text: m[1], bold: true });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

export const slugify = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const cells = (line: string) => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
const isTableRule = (line: string) => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(line);

export function parseLegalMarkdown(source: string): LegalDocument {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const blocks: LegalBlock[] = [];
  let title = '';
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === '') { i++; continue; }

    if (/^# /.test(line)) { title = line.slice(2).trim(); i++; continue; }

    if (/^## /.test(line)) {
      const text = line.slice(3).trim();
      blocks.push({ type: 'heading', text, id: slugify(text) });
      i++;
      continue;
    }

    if (/^- /.test(line)) {
      const items: Inline[][] = [];
      while (i < lines.length && /^- /.test(lines[i])) items.push(parseInline(lines[i++].slice(2).trim()));
      blocks.push({ type: 'list', items });
      continue;
    }

    if (line.trim().startsWith('|') && i + 1 < lines.length && isTableRule(lines[i + 1])) {
      const head = cells(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(cells(lines[i++]));
      blocks.push({ type: 'table', head, rows });
      continue;
    }

    // A paragraph runs until a blank line or the start of another block.
    const para: Inline[][] = [];
    while (i < lines.length && lines[i].trim() !== '' && !/^(#{1,2} |- )/.test(lines[i]) && !lines[i].trim().startsWith('|')) {
      para.push(parseInline(lines[i++].trim()));
    }
    blocks.push({ type: 'paragraph', lines: para });
  }

  return { title, blocks };
}

/** Every word a reader sees, in order: used by tests to prove nothing was added or dropped. */
export function legalPlainText(doc: LegalDocument): string {
  const inl = (runs: Inline[]) => runs.map((r) => r.text).join('');
  const parts = [doc.title];
  for (const b of doc.blocks) {
    if (b.type === 'heading') parts.push(b.text);
    else if (b.type === 'paragraph') parts.push(...b.lines.map(inl));
    else if (b.type === 'list') parts.push(...b.items.map(inl));
    else parts.push(...b.head, ...b.rows.flat());
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

/** The same words read straight from the Markdown, with only its markup removed. */
export function markdownPlainText(source: string): string {
  return source
    .split('\n')
    .filter((l) => !isTableRule(l))
    .map((l) => l.replace(/^#{1,2} /, '').replace(/^- /, '').replace(/\*\*/g, '').replace(/\|/g, ' '))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const LEGAL_DOCS = {
  privacy: { file: 'privacy-policy.md', path: '/privacy' },
  terms: { file: 'terms-of-service.md', path: '/terms' },
  beta: { file: 'beta-test-agreement.md', path: '/beta-agreement' },
} as const;
export type LegalDocId = keyof typeof LEGAL_DOCS;
