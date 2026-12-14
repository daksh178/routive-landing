import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import Reveal, { Accent, EASE } from './Reveal';
import { SERVICE_AREA_LABEL, SERVICE_REGIONS } from '../config/regions';

const planned = SERVICE_REGIONS.filter((r) => !r.enabled).map((r) => r.name);

const FAQS = [
  {
    q: 'What is Routiva?',
    a: 'Routiva is a daily commute matching platform. People who drive the same route every day share their empty seats with people who need a ride on that route, and the cost is split fairly.'
  },
  {
    q: 'Do we need to be going to the same destination?',
    a: 'No. A seeker matches when their pickup and drop both fall along the rider’s route in the same direction. You can get on after the rider’s start or get off before their destination.'
  },
  {
    q: 'Which cities are covered?',
    a: `We are starting in ${SERVICE_AREA_LABEL}.${planned.length ? ` ${planned.join(', ')} and more Gujarat cities are planned next.` : ''} Join the waitlist from any city so we know where to go next.`
  },
  {
    q: 'How much does it cost?',
    a: 'Joining is free. Riders set a fair daily contribution or a fuel split, and seekers see it before they connect. There is no surge pricing.'
  },
  {
    q: 'Is it safe?',
    a: 'Every account verifies its email. You can match with verified commuters only, set gender preferences, and chat in the app before sharing anything else.'
  },
  {
    q: 'Does it work for two-wheelers too?',
    a: 'Yes. Car and bike owners can both offer seats. You set how many seats are available, and Routiva only matches as many people as you can carry.'
  }
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow">FAQ</span>
          <h2 className="mt-5 text-[2.1rem] font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            Questions, <Accent>answered</Accent>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Everything you need to know before you join. Still curious? Join the waitlist and ask us anything when we reach out.
          </p>
          <a href="#waitlist" className="btn-primary group mt-8">
            Join the waitlist <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>

        <div className="divide-y divide-border border-y border-border">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 0.05} y={16}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-serif text-lg italic text-primary">0{i + 1}</span>
                      <span className={`text-base font-bold transition-colors sm:text-lg ${isOpen ? 'text-foreground' : 'text-foreground/80 group-hover:text-foreground'}`}>
                        {item.q}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-foreground group-hover:border-primary/50'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-10 pr-12 text-sm leading-relaxed text-muted-foreground sm:text-base">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
