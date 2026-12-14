import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Route, Sparkles, MessageCircle } from 'lucide-react';
import { SectionHeading, Accent, EASE } from './Reveal';
import PhoneMockup from './PhoneMockup';

const STEPS = [
  {
    icon: Route,
    screen: 'route',
    title: 'Add the route you already take',
    text: 'Set your start, destination, the stops you pass and your usual time. Search any society or landmark, or drop a pin on the map. You do it once.',
    points: ['Any society, landmark or pin', 'Days and departure time', 'Seats and preferences']
  },
  {
    icon: Sparkles,
    screen: 'matches',
    title: 'Get matched along the way',
    text: 'Routiva finds people whose pickup and drop sit on your route, in the same direction, on the same days, around the same time. Every match gets a fit score.',
    points: ['Direction-aware matching', 'Pickup within about 3 km of the route', 'Ranked by distance, time and cost']
  },
  {
    icon: MessageCircle,
    screen: 'chat',
    title: 'Connect, chat, ride together',
    text: 'Send a request. Once it is accepted, chat in the app to fix the exact pickup point, then share the ride every working day with the cost split fairly.',
    points: ['Request and accept in one tap', 'In-app chat, no number sharing needed', 'Same people, every day']
  }
];

function Step({ step, index, onActive, active }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  const Icon = step.icon;
  return (
    <div ref={ref} className="flex min-h-0 flex-col justify-center py-6 lg:min-h-[78vh] lg:py-0">
      <motion.div
        animate={{ opacity: active ? 1 : 0.35 }}
        transition={{ duration: 0.4 }}
        className="max-lg:!opacity-100"
      >
        <div className="flex items-center gap-3">
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-500 ${
              active ? 'bg-primary text-primary-foreground shadow-glow' : 'bg-secondary text-primary'
            }`}
          >
            <Icon className="h-6 w-6" />
          </span>
          <span className="font-serif text-4xl italic text-primary/70">0{index + 1}</span>
        </div>
        <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">{step.title}</h3>
        <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">{step.text}</p>
        <ul className="mt-6 space-y-2.5">
          {step.points.map((p) => (
            <li key={p} className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {p}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Mobile: show this step's screen inline */}
      <div className="mt-10 lg:hidden">
        <PhoneMockup screen={step.screen} className="scale-90" />
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <section id="how-it-works" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeading
        align="split"
        eyebrow="How it works"
        title={
          <>
            From solo drive to <Accent>shared ride</Accent> in three steps
          </>
        }
        subtitle="No more waiting for cabs or driving with empty seats. Routiva turns the route you already take every morning into a shared, dependable ride."
      />

      <div className="mx-auto mt-12 grid max-w-6xl gap-10 lg:mt-4 lg:grid-cols-2 lg:gap-20">
        {/* Desktop: pinned phone that follows the active step */}
        <div className="relative hidden lg:block">
          <div className="sticky top-0 flex h-screen items-center justify-center">
            <div aria-hidden="true" className="absolute h-[420px] w-[420px] rounded-full bg-primary/20 blur-[90px]" />
            <div className="relative">
              <PhoneMockup screen={STEPS[active].screen} />
              {/* Progress rail */}
              <div className="absolute -left-14 top-1/2 flex -translate-y-1/2 flex-col gap-3">
                {STEPS.map((s, i) => (
                  <span key={s.title} className="relative h-12 w-1 overflow-hidden rounded-full bg-border">
                    <motion.span
                      className="absolute inset-x-0 top-0 rounded-full bg-primary"
                      animate={{ height: i <= active ? '100%' : '0%' }}
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="divide-y divide-border lg:divide-y-0">
          {STEPS.map((s, i) => (
            <Step key={s.title} step={s} index={i} active={active === i} onActive={setActive} />
          ))}
        </div>
      </div>
    </section>
  );
}
