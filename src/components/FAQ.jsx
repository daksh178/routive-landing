import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import Reveal, { SectionHeading } from './Reveal';
import { SERVICE_AREA_LABEL, SERVICE_REGIONS } from '../config/regions';

const planned = SERVICE_REGIONS.filter((r) => !r.enabled).map((r) => r.name);

const FAQS = [
  {
    q: 'What is Routiva?',
    a: 'Routiva is a daily commute matching platform. People who drive the same route every day share their empty seats with people who need a ride on that route, and the cost is split fairly.'
  },
  {
    q: 'Do we need to be going to the same destination?',
    a: 'No. A seeker matches when their pickup and drop both fall along the rider’s route in the same direction. You can get off before the rider’s destination, or get on after their start.'
  },
  {
    q: 'Which cities are covered?',
    a: `We are starting in ${SERVICE_AREA_LABEL}.${planned.length ? ` ${planned.join(', ')} and more Gujarat cities are planned next.` : ''} Join the waitlist from any city so we know where to go next.`
  },
  {
    q: 'How much does it cost?',
    a: 'Joining is free. Riders set a fair daily contribution or a petrol split, and seekers see it before they connect. There are no surge prices.'
  },
  {
    q: 'Is it safe?',
    a: 'Every account verifies its email. You can match with verified commuters only, set gender preferences, and chat in the app before sharing anything else.'
  }
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative px-4 py-24 sm:px-6">
      <SectionHeading eyebrow="FAQ" title="Questions, answered" />
      <div className="mx-auto mt-12 max-w-3xl space-y-3">
        {FAQS.map((item, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={item.q} delay={i * 0.06}>
              <div className={`glass overflow-hidden rounded-2xl transition-shadow ${isOpen ? 'shadow-glow' : ''}`}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-foreground sm:px-6"
                  >
                    {item.q}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${isOpen ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'}`}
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
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
