import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import test from 'node:test';

import {
  PASSES, PARTY_MAX, PARTY_LABEL, ALERT_DELIVERY, ALERT_WAYS, BETA_STEPS, COMING_SOON, PASS_SALE_STATUS, PASS_TERMS, BETA_TRIP_PASS,
  alertHref, betaHref, buyHref, buyLabel, passById, registerHref,
} from '../lib/site-facts.ts';
import { LEGAL_DOCS, legalPlainText, markdownPlainText, parseLegalMarkdown } from '../lib/legal-markdown.ts';
import { FAQ_GROUPS, FAQ_ENTRIES } from '../lib/faq-data.ts';

const root = new URL('..', import.meta.url).pathname;
const read = (path) => readFileSync(join(root, path), 'utf8');

function files(dir, pattern, skip = ['.git', '.next', 'node_modules', 'tests']) {
  return readdirSync(dir).flatMap((name) => {
    if (skip.includes(name)) return [];
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path, pattern, skip) : pattern.test(path) ? [path] : [];
  });
}
const pageSources = () => files(join(root, 'app'), /\.tsx?$/).concat(files(join(root, 'components'), /\.tsx?$/), files(join(root, 'lib'), /\.ts$/));

/** The v5 pages, and the copy every visitor can read on them. */
const V5_PAGES = [
  'app/page.tsx', 'components/HomeStory.tsx', 'app/how-it-works/page.tsx', 'app/dining-mobile-order-help/page.tsx',
  'app/lightning-lane-help/page.tsx', 'app/pricing/page.tsx', 'app/pricing/PricingPageClient.tsx', 'app/start/page.tsx',
  'app/start/StartTabs.tsx', 'app/learn/page.tsx', 'lib/faq-data.ts', 'app/about/page.tsx', 'app/partnerships/page.tsx',
  'components/Nav.tsx', 'components/Footer.tsx', 'app/trip-pass/page.tsx', 'lib/site-facts.ts',
];

test('passes: Day $15, Trip $45, Annual $120, each for a party of up to 8', () => {
  assert.deepEqual(PASSES.map((p) => [p.id, p.price]), [['day', 15], ['trip', 45], ['annual', 120]]);
  assert.equal(PARTY_MAX, 8);
  assert.equal(PARTY_LABEL, 'party of up to 8');
  assert.match(PASSES.find((p) => p.id === 'trip').covers, /7 park days in a 15-day window/);
});

test('prices and party sizes are never typed on a page: they come from lib/site-facts.ts', () => {
  const offenders = [];
  for (const path of V5_PAGES.filter((p) => p !== 'lib/site-facts.ts')) {
    const src = read(path);
    if (/\$(?:15|45|120|25|75)\b/.test(src.replace(/\$\{[^}]*\}/g, ''))) offenders.push(`${path}: literal price`);
    if (/\b9[–-]20\b|up to 20|parties of 9|party of 9/i.test(src)) offenders.push(`${path}: party size above 8`);
  }
  assert.deepEqual(offenders, []);
});

test('passes are on sale: each card has a Buy button to the app checkout, and the beta Trip Pass stays a second option', () => {
  assert.equal(PASS_SALE_STATUS, 'Passes are on sale now in the Dart app, with secure checkout by Stripe.');
  assert.match(PASS_TERMS, /one-time purchase, not a subscription, and passes are non-refundable/);
  assert.match(BETA_TRIP_PASS, /Trip Pass is free with a code/);
  // The app's /pricing page runs Stripe checkout; it reads no pass from the URL, so the pass rides in utm_content.
  for (const p of PASSES) {
    const url = new URL(buyHref(p.id, 'pricing-card'));
    assert.equal(`${url.origin}${url.pathname}`, 'https://app.heydart.com/pricing');
    assert.equal(url.searchParams.get('utm_source'), 'heydart.com');
    assert.equal(url.searchParams.get('utm_medium'), 'site');
    assert.equal(url.searchParams.get('utm_campaign'), 'buy');
    assert.equal(url.searchParams.get('utm_content'), `pricing-card-${p.id}`);
  }
  assert.equal(buyLabel(passById('annual')), 'Buy the Annual Pass');
  for (const path of V5_PAGES) assert.doesNotMatch(read(path), /on sale at launch|go(?:es)? on sale|Not yet\./i, path);
  assert.doesNotMatch(read('components/SignupForm.tsx'), /go on sale/i);
  const pricing = read('app/pricing/PricingPageClient.tsx');
  assert.match(pricing, /href=\{buyHref\(p\.id, 'pricing-card'\)\}[^>]*>\{buyLabel\(p\)\}/);
  assert.match(pricing, /StartLink intent="beta" source="pricing-card-trip"[^>]*label="Or get it free during the beta"/);
  assert.doesNotMatch(pricing, /pcard-sale/);
  const tripPass = read('app/trip-pass/page.tsx');
  assert.match(tripPass, /buyHref\('trip', 'trip-pass'\)/);
  assert.match(tripPass, /StartLink intent="beta" source="trip-pass"/);
});

test('legal pages show the owner-approved texts verbatim, and the footer and sitemap list all three', () => {
  for (const [id, { file, path }] of Object.entries(LEGAL_DOCS)) {
    const md = read(`content/legal/${file}`);
    const doc = parseLegalMarkdown(md);
    // Every word of the Markdown is rendered, in order, and nothing is added.
    assert.equal(legalPlainText(doc), markdownPlainText(md), file);
    assert.match(md, /\*\*Effective date:\*\* December 8, 2026/, file);
    assert.match(read(`app${path}/page.tsx`), new RegExp(`<LegalDocument id="${id}" />`), path);
    assert.ok(read('components/Footer.tsx').includes(`<Link href="${path}">`), path);
    assert.ok(read('app/sitemap.ts').includes('${base}' + path + '`'), path);
  }
  const privacy = parseLegalMarkdown(read('content/legal/privacy-policy.md'));
  assert.equal(privacy.title, 'Privacy Policy');
  const table = privacy.blocks.find((b) => b.type === 'table');
  assert.deepEqual(table.head, ['Provider', 'Purpose']);
  assert.equal(table.rows.length, 12);
  const terms = parseLegalMarkdown(read('content/legal/terms-of-service.md'));
  assert.deepEqual(terms.blocks.find((b) => b.type === 'table').rows.map((r) => r.slice(0, 2)),
    [['Day Pass', '$15'], ['Trip Pass', '$45'], ['Annual Pass', '$120 per year']]);
});

test('the site agrees with the legal texts: no analytics claim, Terms prices match the catalog, the legal entity is named', () => {
  const offenders = pageSources()
    .filter((path) => /analytics|interest list|pre-launch discount|Scaffolded for design|counsel fills/i.test(readFileSync(path, 'utf8')))
    .map((path) => relative(root, path));
  assert.deepEqual(offenders, []);
  const terms = read('content/legal/terms-of-service.md');
  for (const p of PASSES) assert.match(terms, new RegExp(`\\| ${p.name} +\\| \\$${p.price}\\b`), p.name);
  assert.match(terms, new RegExp(`party of 1 to ${PARTY_MAX} people`));
  const footer = read('components/Footer.tsx');
  assert.match(footer, /© 2026 Keepstone LLC d\/b\/a Dart Travel and Entertainment Services/);
  assert.doesNotMatch(footer, /HeyDart, Inc/);
});

test('alerts go by email or push from the Dart app, never by text message', () => {
  assert.equal(ALERT_DELIVERY, 'by email, or by push from the Dart app on your phone');
  assert.deepEqual(ALERT_WAYS.map((w) => w.title), ['Email', 'Push from the Dart app']);
  const offenders = pageSources()
    .filter((path) => !path.endsWith('site-facts.ts'))
    .filter((path) => /text message|\bSMS\b|by text\b|come by text|alerts by text/i.test(readFileSync(path, 'utf8')))
    .map((path) => relative(root, path));
  assert.deepEqual(offenders, []);
});

test('walk-up waitlist and mobile order timing are listed only as Coming soon', () => {
  const soon = COMING_SOON.map((c) => c.title);
  assert.ok(soon.includes('Walk-up waitlist timing'));
  assert.ok(soon.includes('Mobile order timing and menus'));
  const offenders = pageSources()
    .filter((path) => !path.endsWith('site-facts.ts'))
    .filter((path) => /walk-up waitlist|mobile order (?:timing|pickup|wait)/i.test(readFileSync(path, 'utf8')))
    .map((path) => relative(root, path));
  assert.deepEqual(offenders, []);
});

test('beta flow matches the app: agreement, code by email, redeem, choose a start date', () => {
  assert.deepEqual(BETA_STEPS.map((s) => s.title), [
    'Accept the Beta Test Agreement', 'Get your code by email', 'Redeem it in Dart', 'Choose your start date',
  ]);
  assert.match(betaHref('x'), /^https:\/\/app\.heydart\.com\/beta\?/);
  assert.match(registerHref('x'), /^https:\/\/app\.heydart\.com\/register\?/);
  assert.match(alertHref('x'), /^https:\/\/app\.heydart\.com\/search\?.*utm_content=x/);
});

test('no prototype leftovers: confirm-before-publishing notes, October 25, live concierge, empty art slots', () => {
  const offenders = pageSources().flatMap((path) => {
    const src = readFileSync(path, 'utf8');
    return [/Confirm before publishing/i, /DesignNote|design-note/, /October 25/i, /live concierge/i, /ArtSlot|image-slot/]
      .filter((re) => re.test(src)).map((re) => `${relative(root, path)}: ${re}`);
  });
  assert.deepEqual(offenders, []);
  // The pricing page's Trip Pass link points at a section that exists on How it works.
  assert.doesNotMatch(read('app/pricing/PricingPageClient.tsx'), /how-it-works[?#]s?=?timeline/);
  assert.match(read('app/how-it-works/page.tsx'), /id="day"/);
});

test('FAQ covers prices, party size, alert channels and the beta, and drops locked-controls claims', () => {
  const text = FAQ_ENTRIES.map(([q, a]) => `${q} ${a}`).join('\n');
  assert.match(text, /Day Pass \$15, Trip Pass \$45, Annual Pass \$120, each for a party of up to 8/);
  assert.match(text, /by email, or by push from the Dart app/);
  assert.match(text, /Accept the Beta Test Agreement/);
  assert.doesNotMatch(text, /locked|text message/i);
  assert.equal(FAQ_GROUPS[0].label, 'Getting started');
  const learn = read('app/learn/page.tsx');
  assert.match(learn, /'@type': 'FAQPage'/);
});

test('every image the site ships from public/images/v5 is at most 300 KB', () => {
  const big = files(join(root, 'public/images/v5'), /\.(webp|avif|png|jpe?g)$/)
    .filter((path) => statSync(path).size > 300 * 1024)
    .map((path) => relative(root, path));
  assert.deepEqual(big, []);
  // Pages reference only the converted images, never the multi-megabyte PNG originals.
  const pngRefs = V5_PAGES.flatMap((path) => [...read(path).matchAll(/\/images\/([a-z0-9-]+\.png)/g)].map((m) => `${path}: ${m[1]}`));
  assert.deepEqual(pngRefs, []);
});

test('every route that existed before v5 still has a page, and the sitemap lists /start', () => {
  for (const route of ['page.tsx', 'about', 'dining-mobile-order-help', 'disclaimer', 'disney-world-with-kids', 'first-time-disney-world',
    'guides', 'guides/[slug]', 'how-it-works', 'learn', 'lightning-lane-help', 'partnerships', 'pricing', 'privacy', 'terms',
    'trip-pass', 'studio/[[...tool]]', 'start', 'beta-agreement']) {
    const path = route.endsWith('.tsx') ? `app/${route}` : `app/${route}/page.tsx`;
    assert.ok(statSync(join(root, path)).isFile(), path);
  }
  assert.match(read('app/sitemap.ts'), /\/start`/);
});
