/**
 * FAQ groups for /learn (v5 grouping). Prices, party size, alert channels, beta steps and the
 * Coming soon list come from lib/site-facts.ts so each fact has one wording.
 */
import {
  ALERT_DELIVERY, ALERT_DELIVERY_DETAIL, BETA_STEPS, BETA_TRIP_PASS, COMING_SOON, CONTACT_EMAIL, PARTY_LABEL, PARTY_MAX,
  PASS_SALE_STATUS, passById,
} from './site-facts.ts';

const day = passById('day'), trip = passById('trip'), annual = passById('annual');
const betaSteps = BETA_STEPS.map((s, i) => `${i + 1}. ${s.title}.`).join(' ');
const comingSoon = COMING_SOON.map((c) => c.title.toLowerCase()).join(', ');

export type FaqGroup = { id: string; label: string; entries: [string, string][] };

export const FAQ_GROUPS: FaqGroup[] = [
  { id: 'start', label: 'Getting started', entries: [
    ['How do I get started?', 'Choose Plan with Dart for free and create your account in Dart. Then introduce your party, connect My Disney Experience if you’d like your reservations on the plan, and ask Dart your first question. All of that is free.'],
    ['What do I need before I start?', 'Your trip dates, or a rough idea of them. A My Disney Experience account lets Dart show your existing reservations, and you can connect it whenever you’re ready.'],
    ['Should I start with planning or alerts?', 'Whichever is on your mind. If there’s a restaurant or a Boutique appointment you’re hoping for, start with an alert. If you’re still deciding which park to do on which day, start by asking Dart.'],
    ['Is there a Dart app?', `Dart runs in your browser, on a computer or a phone. Add it to your phone’s home screen and it works like an app, with push alerts. There’s also an iPhone beta app.`],
  ] },
  { id: 'free', label: 'Pre-Trip planning (free)', entries: [
    ['Can I use Dart for free?', 'Yes. Planning before your trip is free: ask Dart questions, build and refine your itinerary, connect My Disney Experience to see your existing dining and Lightning Lane reservations, and set dining and experience alerts. A pass adds In-Trip help and Lightning Lane alerts and management.'],
    ['Do my alerts stop when my trip starts?', 'Dining and experience alerts are free before your trip. Alerts still open once your trip begins keep running with a pass.'],
    ['How will I get my alerts?', `Alerts reach you ${ALERT_DELIVERY}. ${ALERT_DELIVERY_DETAIL} Push is the quickest way to hear first and book before someone else does.`],
    ['Does Dart book dining reservations for me?', `No. Dart lets you know when a matching table opens, ${ALERT_DELIVERY}, and gives you a Book button. You complete the reservation in My Disney Experience. An alert doesn’t hold the table.`],
    ['How big a party can an alert cover?', `Up to ${PARTY_MAX} people.`],
  ] },
  { id: 'beta', label: 'Public beta', entries: [
    ['What is the public beta?', `Dart is in public beta now. ${BETA_TRIP_PASS} Dart needs real families on real park days before launch, and what beta families run into helps us make it better.`],
    ['Who can join?', 'Everyone. There is no application or selection.'],
    ['How do I get the free Trip Pass?', `${betaSteps} Joining our email list on its own doesn’t add a pass.`],
    ['How long does the beta last?', 'We’ll end the free Trip Pass offer when Dart is ready for launch, and we’ll say so here first.'],
    ['Are partner Annual Passes part of the beta?', 'No. Complimentary Annual Passes for some travel-planner and content partners are separate arrangements. See Partnerships.'],
  ] },
  { id: 'passes', label: 'Passes and In-Trip help', entries: [
    ['What does a pass add?', 'Help during your trip: live waits, walking routes and directions, rain timing when you ask, plan changes, dining and experience alerts that keep running, and resort and rest-day help. Passes also include Lightning Lane alerts and management, which can start before you arrive.'],
    ["What's the difference between Day Pass, Trip Pass, and Annual Pass?", `How long they last. Day Pass covers one park day. Trip Pass covers up to 7 park days in a 15-day window, rest days included. Annual Pass covers every park day for a year. Each covers a ${PARTY_LABEL}, and every pass includes everything Dart does In-Trip.`],
    ['What does Dart cost?', `Planning is free. Day Pass $${day.price}, Trip Pass $${trip.price}, Annual Pass $${annual.price}, each for a ${PARTY_LABEL}. No per-person fees and no separate dining add-on. ${PASS_SALE_STATUS} ${BETA_TRIP_PASS}`],
    ['Can I start a pass before my trip?', 'Yes. You choose the start date. Start it a few days early if you’d like Dart booking Lightning Lanes when your booking window opens. Planning and alerts before your trip don’t need a pass.'],
    ['Does Dart work for large groups?', `A pass covers a party of up to ${PARTY_MAX}. If your group is bigger, email us at ${CONTACT_EMAIL}.`],
  ] },
  { id: 'disney', label: 'Disney connection', entries: [
    ['Do I need a My Disney Experience account?', 'Yes. My Disney Experience is where you buy Lightning Lane access, book dining, and place mobile orders. Dart works alongside it and does not replace it.'],
    ['How does Dart connect to My Disney Experience?', 'Through a standard Friends & Family connection. Dart can see your party, tickets, and existing dining and Lightning Lane reservations, and show them in your plan. Dart never stores your Disney password.'],
    ['Is Dart affiliated with Disney?', 'No. Dart and HeyDart are not affiliated with, endorsed by, or sponsored by The Walt Disney Company or any of its affiliates or subsidiaries. All Disney park names, attraction names, and related marks are the property of their respective owners.'],
  ] },
  { id: 'capabilities', label: 'Capabilities', entries: [
    ['What is Lightning Lane Multi Pass?', 'A paid Walt Disney World service that lets guests reserve return times for select attractions and enter through the Lightning Lane queue. It replaced Genie+. You buy it in My Disney Experience.'],
    ['Can Dart book or change my Lightning Lanes?', 'With a pass, yes. You buy Multi Pass in My Disney Experience; after that, Dart can book, replace, and reschedule your selections. It books the rides you’ve set alerts for when your window opens, books the next one after you tap in, and moves times when a better one opens. Seeing reservations you already have is free.'],
    ['What about Lightning Lane Single Pass?', 'You buy Single Pass in My Disney Experience. Dart shows them in your plan and schedules the day around them.'],
    ['Does Dart place my mobile orders?', 'No. You place mobile orders in My Disney Experience.'],
    ['What’s coming soon?', `Not built yet: ${comingSoon}. We’ll add them to the site when they work.`],
    ['Does Dart help outside the parks?', 'Yes, with a pass. Resort and rest-day help covers pool days, Disney Springs, hotel dining, transportation, and getting ready for tomorrow.'],
    ['Does Dart work at Disneyland?', 'No. Walt Disney World only.'],
    ['Does Dart join Virtual Queues?', 'No.'],
  ] },
  { id: 'about', label: 'About us', entries: [
    ['Who built Dart?', 'A husband-and-wife team. He worked at Disneyland through college and is a software founder; she started a bespoke travel agency planning custom trips. They’re DVC members and annual passholders. Read more on the About page.'],
    ['How do I get in touch?', `Email ${CONTACT_EMAIL}. We read every message. For partnerships, see the Partnerships page.`],
  ] },
];

/** Every question and answer, in page order (used for the FAQPage structured data). */
export const FAQ_ENTRIES: [string, string][] = FAQ_GROUPS.flatMap((g) => g.entries);
