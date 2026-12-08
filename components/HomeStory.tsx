'use client';

import { useEffect, useRef, useState } from 'react';
import NextImage from 'next/image';
import Link from 'next/link';
import { CTA } from '@/lib/site-facts';

type Beat = { clock: string; when: string; shot: string; title: string; body: string; chat: ['you' | 'dart', string][] };

/**
 * "Maya wants a makeover. Eli wants Space Mountain." The homepage story, in two tabs that share
 * one sticky clock and phone. Wording follows the launch gap report's rewordings (Home #1 to #3):
 * Mom reads the cancellation deadline herself, the Peter Pan booking comes from an alert she set,
 * and she asks Dart about the rain.
 */
const STORY: Record<'plan' | 'day', Beat[]> = {
  plan: [
    { clock: '8:40 PM', when: 'Three weeks before', shot: '25-chat-bbb-booked', title: 'Start with the Boutique',
      body: 'Boutique appointments go fast, so Mom asks about that first. There’s a 10:00 on Tuesday, and she books it in My Disney Experience from the link Dart gives her.',
      chat: [['you', 'Can Maya do Bibbidi Bobbidi Boutique Tuesday morning?'],
        ['dart', 'Yes. Bibbidi Bobbidi Boutique in the castle has a 10:00 AM opening on Tuesday. Here’s the booking link for you.']] },
    { clock: '8:41 PM', when: 'Three weeks before', shot: '04-chat-dining-alert-created', title: 'Royal Table is full',
      body: 'Lunch at the castle in the new dress is the part Maya will remember, and there’s nothing open. Dart sets an alert for 11:45 to 1:00 and keeps watching. Tables come and go as other families change plans.',
      chat: [['you', 'Can we do Royal Table right after?'],
        ['dart', 'Nothing’s open at Cinderella’s Royal Table for four on Tuesday between 11:45 and 1:00. I’ll watch it and tell you as soon as a table opens.']] },
    { clock: '8:43 PM', when: 'Three weeks before', shot: '26-chat-lunch-booked', title: 'A backup lunch',
      body: 'In case Royal Table doesn’t come through, Dart suggests Be Our Guest. There’s a 12:15, it’s a short walk, and it still feels like an occasion. Enchanted Tales with Belle is right next door for after.',
      chat: [['you', 'Is there somewhere else we could do a nice lunch after?'],
        ['dart', 'Be Our Guest, a few minutes’ walk from the castle. It still feels special in her new look, and it has a 12:15 PM table for four on Tuesday.']] },
    { clock: '8:45 PM', when: 'Three weeks before', shot: '06-chat-split-party', title: 'Something for Eli to do',
      body: 'Now Eli needs something to do while his sister gets her makeover. Dart suggests Tomorrowland for Eli and Dad, confirms he’s tall enough for Space Mountain, and explains how to split the Lightning Lanes between the four of them.',
      chat: [['you', 'What can Eli and Dad do while Maya’s at the Boutique?'],
        ['dart', 'Head to Tomorrowland. At 46", Eli can ride Space Mountain and Tomorrowland Speedway. TRON needs 48", so skip a Single Pass for it this trip. When your window opens, book Space Mountain for Eli and Dad and Peter Pan’s Flight after lunch for you and Maya. Each of you can hold only one top-tier ride until you’ve used your first one.']] },
    { clock: '8:47 PM', when: 'Three weeks before', shot: '07-plan-day-planning', title: 'Fireworks',
      body: 'Happily Ever After is at 8:00. Dart adds it, plus half an hour before to get to Town Square. The castle looks small from back there, but it’s the last part of Main Street to fill and the closest to the exit with tired kids. Tuesday is done, and it’s on the calendar.',
      chat: [['you', 'Let’s make sure we see the fireworks Tuesday.'],
        ['dart', 'Happily Ever After starts at 8:00 PM. I added it to Tuesday with 30 minutes before it to get to a spot. From Town Square the castle looks smaller, but you’ll be first to the exit with tired kids.']] },
  ],
  day: [
    { clock: '9:20 AM', when: 'Tuesday', shot: '14-alert-dining-fired', title: 'The Royal Table alert comes through',
      body: '9:20, on Main Street on the way to the Boutique. A table opens at 12:00. The app won’t hold two lunches that close together on one account, so Dad books it in his My Disney Experience before Maya’s in the chair.',
      chat: [['dart', 'Table open · Cinderella’s Royal Table. Tue, Nov 10 · 12:00 PM · Party of 4.']] },
    { clock: '9:46 AM', when: 'Tuesday', shot: '15-chat-cancel-reminder', title: 'Cancel the backup',
      body: 'Two lunches on the schedule now. Mom opens the Be Our Guest reservation in Dart, sees free cancellation until 10:15, and cancels it in My Disney Experience with time to spare.',
      chat: [] },
    { clock: '10:22 AM', when: 'Tuesday', shot: '16-plan-ll-booked-tapin', title: 'Peter Pan after lunch',
      body: 'The night before, Mom set a Peter Pan’s Flight alert for Dad and Eli. When they scan in at Space Mountain, Dart books it. It comes back at 1:45, the same hour Mom and Maya already hold, so all four ride together after lunch.',
      chat: [['dart', 'Hope you enjoyed Space Mountain! I’ve booked Peter Pan’s Flight for you and Eli at 1:45–2:45 PM.']] },
    { clock: '12:48 PM', when: 'Tuesday', shot: '17-chat-ll-moved', title: 'Small world moves up',
      body: 'A 7:00 “it’s a small world” is late for a four-year-old. At breakfast, Mom asked Dart to look for something earlier. A 3:30 opened up around lunch, and Dart made the switch.',
      chat: [['you', 'Can you try to get small world earlier today?'], ['dart', 'Good news! I moved “it’s a small world” from 7:00 PM to 3:30–4:30 PM for all four of you.']] },
    { clock: '1:05 PM', when: 'Tuesday', shot: '13-plan-day-live', title: 'Rain at 3:30?',
      body: 'Clouds are building. Mom asks Dart whether it’s going to rain. Small world is indoors, so the ride is still on, and Dart suggests ponchos for the walk over.',
      chat: [['you', 'Is it going to rain this afternoon?'],
        ['dart', 'Rain is likely around 3:30, right when you have “it’s a small world”. It’s indoors, so the rain shouldn’t matter once you’re on the boat. Ponchos help for the walk over.']] },
  ],
};

function StoryPhone({ shots, active }: { shots: string[]; active: number }) {
  return (
    <div className="st-phone" aria-label="Dart app">
      <div className="st-phone-screen">
        {shots.map((s, i) => (
          <NextImage
            key={`${s}-${i}`}
            src={`/images/v5/shots/${s}.webp`}
            alt=""
            width={580}
            height={1257}
            sizes="290px"
            className={i === active ? 'on' : ''}
          />
        ))}
      </div>
    </div>
  );
}

export default function HomeStory() {
  const [tab, setTab] = useState<'plan' | 'day'>('plan');
  const [step, setStep] = useState(0);
  const beatsRef = useRef<HTMLDivElement>(null);
  const secRef = useRef<HTMLElement>(null);
  const beats = STORY[tab];

  useEffect(() => {
    const onScroll = () => {
      const els = beatsRef.current ? [...beatsRef.current.querySelectorAll('.st-beat')] : [];
      const mid = window.innerHeight * 0.55;
      let i = 0;
      els.forEach((el, n) => { if (el.getBoundingClientRect().top < mid) i = n; });
      setStep(i);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [tab]);

  const pick = (t: 'plan' | 'day') => {
    if (t === tab) return;
    setTab(t);
    setStep(0);
    const top = (secRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 70;
    if (window.scrollY > top) window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
  };
  const cur = beats[Math.min(step, beats.length - 1)];

  return (
    <section className="section st" ref={secRef}>
      <div className="container">
        <div className="st-head">
          <div>
            <div className="eyebrow">An example trip</div>
            <h2 className="h-section" style={{ marginTop: 12, maxWidth: 720 }}>Maya wants a makeover. Eli wants Space Mountain.</h2>
            <p className="lead" style={{ marginTop: 12, maxWidth: 640 }}>
              Maya is 4 and Eli is 6. Three weeks before the trip, after the kids are in bed, their mom sits down with Dart
              to figure out Tuesday at Magic Kingdom. Switch to In-Trip to see how the day goes.
            </p>
          </div>
          <div className="st-tabs" role="tablist" aria-label="Story">
            <button role="tab" aria-selected={tab === 'plan'} className={tab === 'plan' ? 'on' : ''} onClick={() => pick('plan')}>
              <strong>Pre-Trip</strong><span>Free</span>
            </button>
            <button role="tab" aria-selected={tab === 'day'} className={tab === 'day' ? 'on' : ''} onClick={() => pick('day')}>
              <strong>In-Trip</strong><span>With a pass</span>
            </button>
          </div>
        </div>
        <div className={`st-body t-${tab}`}>
          <div className="st-rail">
            <div className="st-rail-in">
              <div className="st-clock">
                <div className="st-clock-when">{cur.when}</div>
                <div className="st-clock-t" key={cur.clock}>{cur.clock}</div>
              </div>
              <StoryPhone shots={beats.map((x) => x.shot)} active={Math.min(step, beats.length - 1)} key={tab} />
            </div>
          </div>
          <div className="st-beats" ref={beatsRef} key={tab}>
            {beats.map((b, i) => (
              <article key={b.clock} className={`st-beat${i === step ? ' on' : ''}`}>
                <div className="st-beat-t">{b.clock}</div>
                <h3>{b.title}</h3>
                <p>{b.body}</p>
                <div className="st-chat">
                  {b.chat.map(([who, text], j) => (
                    <div key={j} className={`st-msg ${who}`}>
                      {who === 'dart' && <NextImage src="/images/v5/dart-avatar-64.webp" alt="" width={32} height={32} />}
                      <p>{text}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
            <div className="st-end">
              {tab === 'plan' ? (
                <>
                  <p>Everything up to here is free, including the alerts.</p>
                  <Link href="/start?intent=plan&source=home-story-plan" className="btn btn-primary">{CTA.plan} →</Link>
                </>
              ) : (
                <>
                  <p>Help on the day comes with a pass. During the beta, the Trip Pass is free with a code.</p>
                  <Link href="/start?intent=beta&source=home-story-day" className="btn btn-primary">{CTA.beta} →</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
