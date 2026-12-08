/**
 * One wording per fact (site charter): every price, party size, alert channel, beta step and
 * "coming soon" item shown on more than one page comes from here. Pages import these values
 * instead of typing them.
 *
 * Sources checked 2026-12-08: the Dart app's pass catalog and Stripe checkout (Day $15, Trip $45
 * for up to 7 park days in a 15-day window, Annual $120 for 365 days, party of 1 to 8), the
 * owner's pricing decision of 2026-12-08 (passes on sale from day one, Buy goes to the app's
 * checkout), the approved Terms of Service and Beta Test Agreement, and the beta sign-up flow
 * (agreement, single-use code by email, redeem, choose a start date).
 */

/** Largest party a pass covers today. Dining party size also caps here. */
export const PARTY_MAX = 8;
export const PARTY_LABEL = `party of up to ${PARTY_MAX}`;
export const PARTY_RANGE = `1–${PARTY_MAX}`;

export type PassId = 'day' | 'trip' | 'annual';

export interface Pass {
  id: PassId;
  name: 'Day Pass' | 'Trip Pass' | 'Annual Pass';
  price: number;
  /** Short line shown under the name. */
  covers: string;
  /** Unit shown next to the price. */
  unit: string;
  eyebrow: string;
  body: string;
  list: string[];
}

export const PASSES: readonly Pass[] = [
  {
    id: 'day',
    name: 'Day Pass',
    price: 15,
    covers: 'One park day',
    unit: 'park day',
    eyebrow: 'For the day',
    body: 'One park day of In-Trip help, from rope drop to fireworks.',
    list: ['1 park day', 'In-Trip help and Lightning Lane management', 'Your alerts keep running that day'],
  },
  {
    id: 'trip',
    name: 'Trip Pass',
    price: 45,
    covers: 'Up to 7 park days in a 15-day window',
    unit: 'trip',
    eyebrow: 'For the trip',
    body: 'Up to 7 park days in a 15-day window, with rest days in between included.',
    list: ['Up to 7 park days in 15 days', 'Rest days included', 'One purchase covers the vacation'],
  },
  {
    id: 'annual',
    name: 'Annual Pass',
    price: 120,
    covers: 'Every park day for a year',
    unit: 'year',
    eyebrow: 'For the year',
    body: 'Every park day for 365 days. Dart remembers your party and preferences between visits.',
    list: ['Every park day for 365 days', 'Saved party and preferences', `Parties of up to ${PARTY_MAX}`],
  },
] as const;

export const passById = (id: PassId): Pass => PASSES.find((p) => p.id === id)!;
export const LOWEST_PRICE = Math.min(...PASSES.map((p) => p.price));

/**
 * Passes are on sale from day one (owner decision 2026-12-08). Buying happens in the Dart app:
 * its /pricing page runs Stripe checkout. The beta Trip Pass by code stays as a second option.
 */
export const PASS_SALE_STATUS = 'Passes are on sale now in the Dart app, with secure checkout by Stripe.';
/** From the Terms of Service, sections 3 and 4. */
export const PASS_TERMS = 'Each pass is a one-time purchase, not a subscription, and passes are non-refundable. You choose its start date when you buy it.';
export const PRICE_PROMISE = 'One price for the whole party, with no per-person fees.';
export const BETA_TRIP_PASS = 'During the beta, the Trip Pass is free with a code.';
export const buyLabel = (pass: Pass) => `Buy the ${pass.name}`;

/** How alerts reach people. Text messages are not offered. */
export const ALERT_DELIVERY = 'by email, or by push from the Dart app on your phone';
export const ALERT_DELIVERY_DETAIL =
  'Push comes from the Dart web app once you add it to your home screen, or from the Dart iPhone beta app.';
export const ALERT_WAYS: readonly { title: string; body: string; tag?: string }[] = [
  { title: 'Email', body: 'Every alert can reach you by email, free.' },
  {
    title: 'Push from the Dart app',
    body: `The quickest way to hear first. ${ALERT_DELIVERY_DETAIL}`,
    tag: 'Fastest',
  },
];

/** The beta flow as it works in Dart today. */
export const BETA_STEPS: readonly { title: string; body: string }[] = [
  { title: 'Accept the Beta Test Agreement', body: 'Everyone is eligible. There’s no application.' },
  { title: 'Get your code by email', body: 'We email you a single-use code for a free Trip Pass.' },
  { title: 'Redeem it in Dart', body: 'The code adds a Trip Pass to your account, on the web or in the iPhone app.' },
  { title: 'Choose your start date', body: 'Start it with your trip, or a few days early if you want Lightning Lane help before you arrive.' },
];

/** Not built yet. Listed as Coming soon, never as a pass feature. */
export const COMING_SOON: readonly { title: string; body: string }[] = [
  { title: 'Walk-up waitlist timing', body: 'When it’s a good moment to join a restaurant’s walk-up waitlist.' },
  { title: 'Mobile order timing and menus', body: 'When pickup windows open, and what’s on the menu.' },
  { title: 'Hotel and DVC availability', body: 'Resort rooms and DVC villas for your dates.' },
];

/** Dart app links. Anyone can search without an account; Alert me creates the account. */
export const APP_ORIGIN = 'https://app.heydart.com';
const withUtm = (path: string, campaign: string, source?: string) =>
  `${APP_ORIGIN}${path}?utm_source=heydart.com&utm_medium=site&utm_campaign=${campaign}${
    source ? `&utm_content=${encodeURIComponent(source)}` : ''
  }`;
export const alertHref = (source?: string) => withUtm('/search', 'free-alert', source);
export const registerHref = (source?: string) => withUtm('/register', 'plan', source);
export const betaHref = (source?: string) => withUtm('/beta', 'beta', source);
/**
 * Buy goes to the app's pricing page, which signs the visitor in and starts Stripe checkout
 * (POST /api/stripe/checkout). The app reads no pass type from the URL (checked 2026-12-08 on
 * lightning-lane origin/main), so the pass is not preselected; utm_content carries it instead.
 */
export const buyHref = (pass: PassId, source = 'site') => withUtm('/pricing', 'buy', `${source}-${pass}`);

/** Literal, intent-specific CTA labels from the voice guidelines. */
export const CTA = {
  plan: 'Plan with Dart for free',
  dining: 'Create a free alert',
  beta: 'Get a free beta Trip Pass',
  pricing: 'See trip pricing',
  passes: 'See the passes',
} as const;

export const CONTACT_EMAIL = 'hello@heydart.com';
export const PARTNER_EMAIL = 'partnerships@heydart.com';

export const SITE_DESCRIPTION =
  'Plan your Walt Disney World trip free with Dart: ask questions, build each park day, keep your reservations in one place, and get dining and experience alerts. Dart is in public beta.';
