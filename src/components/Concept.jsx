import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Car, User, ArrowRight } from 'lucide-react';
import Reveal, { SectionHeading, Accent, EASE } from './Reveal';

const STOPS = ['Naroda', 'Bapunagar', 'Shahibaug', 'Income Tax', 'Gurukul', 'Thaltej'];

const SCENARIOS = [
  {
    id: 'fit',
    tab: 'Fits the route',
    seeker: 'Bapunagar to Gurukul',
    from: 1,
    to: 4,
    match: true,
    verdict: 'Match',
    reason: 'Pickup and drop both sit on the rider’s route, in the same direction. The seeker gets off before Thaltej, and that is fine.',
    checks: [
      { label: 'Pickup on the route', ok: true },
      { label: 'Drop on the route', ok: true },
      { label: 'Same direction', ok: true },
      { label: 'Time within 15 min', ok: true }
    ]
  },
  {
    id: 'reverse',
    tab: 'Wrong direction',
    seeker: 'Gurukul to Bapunagar',
    from: 4,
    to: 1,
    match: false,
    verdict: 'No match',
    reason: 'Both points are on the route, but the seeker travels the opposite way. The rider would have to turn back, so Routiva never suggests it.',
    checks: [
      { label: 'Pickup on the route', ok: true },
      { label: 'Drop on the route', ok: true },
      { label: 'Same direction', ok: false },
      { label: 'Time within 15 min', ok: true }
    ]
  },
  {
    id: 'off',
    tab: 'Off the route',
    seeker: 'Bopal to Gurukul',
    from: null,
    to: 4,
    match: false,
    verdict: 'No match',
    reason: 'The drop is on the route, but Bopal is far from it. A long detour is unfair to the rider, so the pickup must be close to the route.',
    checks: [
      { label: 'Pickup on the route', ok: false },
      { label: 'Drop on the route', ok: true },
      { label: 'Same direction', ok: true },
      { label: 'Time within 15 min', ok: true }
    ]
  }
];

function RouteTrack({ scenario }) {
  const step = 100 / (STOPS.length - 1);
  const hasSegment = scenario.from !== null;
  const left = hasSegment ? Math.min(scenario.from, scenario.to) * step : 0;
  const width = hasSegment ? Math.abs(scenario.to - scenario.from) * step : 0;
  const tone = scenario.match ? 'bg-emerald-500' : 'bg-red-400';

  return (
    <div className="relative px-3 pb-16 pt-16 sm:px-6 sm:pb-12">
      <div className="relative h-2.5 rounded-full bg-primary/20">
        {/* Rider's car driving the whole route */}
        <motion.div
          className="absolute -top-11 z-10 -translate-x-1/2"
          animate={{ left: ['0%', '100%'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 }}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow">
            <Car className="h-4 w-4" />
          </span>
        </motion.div>

        {/* Seeker's segment */}
        <AnimatePresence mode="wait">
          {hasSegment && (
            <motion.div
              key={scenario.id}
              className={`absolute inset-y-0 rounded-full ${tone}`}
              style={{ left: `${left}%` }}
              initial={{ width: 0 }}
              animate={{ width: `${width}%` }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
            />
          )}
        </AnimatePresence>

        {/* Direction arrow for the seeker */}
        {hasSegment && (
          <motion.span
            key={`arrow-${scenario.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 ${scenario.to < scenario.from ? 'rotate-180' : ''}`}
            style={{ left: `${left + width / 2}%` }}
          >
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-white ${tone}`}>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </motion.span>
        )}

        {STOPS.map((s, i) => {
          const isEnd = i === scenario.from || i === scenario.to;
          return (
            <div key={s} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${i * step}%` }}>
              <div
                className={`h-5 w-5 rounded-full border-[3px] bg-card transition-colors duration-500 ${
                  isEnd ? (scenario.match ? 'border-emerald-500' : 'border-red-400') : 'border-primary'
                }`}
              />
              <span
                className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold sm:top-7 sm:text-xs ${
                  isEnd ? 'text-foreground' : 'text-muted-foreground'
                } ${i % 2 === 1 ? 'top-11' : 'top-7'} ${i === 0 ? 'max-sm:left-0 max-sm:translate-x-0' : ''} ${
                  i === STOPS.length - 1 ? 'max-sm:left-auto max-sm:right-0 max-sm:translate-x-0' : ''
                }`}
              >
                {s}
              </span>
            </div>
          );
        })}
      </div>

      {/* Off-route pickup marker */}
      <AnimatePresence>
        {!hasSegment && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-0 left-[58%] flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] font-bold text-red-600"
          >
            <User className="h-3.5 w-3.5" /> Bopal, about 9 km off route
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Concept() {
  const [active, setActive] = useState(SCENARIOS[0]);

  return (
    <section id="matching" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeading
        eyebrow="Why Routiva is different"
        title={
          <>
            Same route does <Accent>not</Accent> mean same destination
          </>
        }
        subtitle="Most carpool apps only match people going from the same place to the same place. Routiva matches anyone whose trip fits inside a rider’s route, in the right direction. Try it."
      />

      <Reveal delay={0.1} className="mx-auto mt-14 max-w-5xl">
        <div className="gradient-border overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-30px_rgba(120,60,10,0.3)]">
          {/* Scenario tabs */}
          <div role="tablist" aria-label="Matching scenarios" className="flex gap-1 overflow-x-auto border-b border-border bg-background p-2">
            {SCENARIOS.map((s) => (
              <button
                key={s.id}
                role="tab"
                type="button"
                aria-selected={active.id === s.id}
                onClick={() => setActive(s)}
                className={`relative flex-1 rounded-2xl px-1.5 py-2.5 text-[11px] font-bold leading-tight sm:whitespace-nowrap transition-colors sm:px-4 sm:text-sm ${
                  active.id === s.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {active.id === s.id && (
                  <motion.span layoutId="scenario-tab" className="absolute inset-0 rounded-2xl bg-card shadow-card" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{s.tab}</span>
              </button>
            ))}
          </div>

          <div className="grid gap-0 lg:grid-cols-[1.4fr_1fr]">
            <div className="flex flex-col border-b border-border p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-bold text-foreground">
                  <Car className="h-3.5 w-3.5 text-primary" /> Rider: Naroda to Thaltej
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-bold text-foreground">
                  <User className="h-3.5 w-3.5 text-primary" /> Seeker: {active.seeker}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-center">
                <RouteTrack scenario={active} />
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-muted-foreground">
                <span className="flex items-center gap-2"><span className="h-2 w-6 rounded-full bg-primary/30" /> Rider’s route</span>
                <span className="flex items-center gap-2"><span className="h-2 w-6 rounded-full bg-emerald-500" /> Seeker’s trip (match)</span>
                <span className="flex items-center gap-2"><span className="h-2 w-6 rounded-full bg-red-400" /> Seeker’s trip (no match)</span>
              </div>
            </div>

            <div className="p-6 sm:p-8" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                >
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-extrabold ${
                      active.match ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'
                    }`}
                  >
                    {active.match ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />} {active.verdict}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{active.reason}</p>
                  <ul className="mt-5 space-y-2">
                    {active.checks.map((c, i) => (
                      <motion.li
                        key={c.label}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.07 }}
                        className="flex items-center justify-between rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-semibold text-foreground"
                      >
                        {c.label}
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full text-white ${c.ok ? 'bg-emerald-500' : 'bg-red-400'}`}
                        >
                          {c.ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
