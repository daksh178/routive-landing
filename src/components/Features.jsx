import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Users, MessageCircle, BadgeIndianRupee, Clock, MailCheck, BadgeCheck } from 'lucide-react';
import { SectionHeading, Accent, EASE, useSpotlight } from './Reveal';

/* The score weights below are the real ones used by the Routiva matching engine. */
const FACTORS = [
  { label: 'Distance to your route', weight: 40 },
  { label: 'Departure time', weight: 30 },
  { label: 'Shared days', weight: 15 },
  { label: 'Cost fit', weight: 15 }
];

function Tile({ className = '', delay = 0, children }) {
  const onMove = useSpotlight();
  return (
    <motion.article
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={`surface spotlight group overflow-hidden rounded-[1.75rem] p-6 sm:p-7 ${className}`}
    >
      {children}
    </motion.article>
  );
}

function TileHead({ icon: Icon, title, text }) {
  return (
    <>
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-primary transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-5 text-lg font-extrabold tracking-tight text-foreground">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
    </>
  );
}

function ScoreRing({ value = 96 }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-36 w-36 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--secondary)" strokeWidth="10" />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c * (1 - value / 100) }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.3, ease: EASE }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-extrabold tracking-tight text-foreground">{value}%</span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Route fit</span>
      </div>
    </div>
  );
}

function PreferenceChips() {
  const options = ['Any', 'Same gender', 'Women only'];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % options.length), 1800);
    return () => clearInterval(t);
  }, [options.length]);
  return (
    <div className="mt-5 flex gap-1 rounded-2xl bg-background p-1.5">
      {options.map((o, idx) => (
        <span key={o} className="relative flex min-w-0 flex-1 items-center justify-center rounded-xl px-1.5 py-2 text-center text-[11px] font-bold leading-tight">
          {idx === i && (
            <motion.span layoutId="pref-chip" className="absolute inset-0 rounded-xl bg-primary shadow-glow" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
          )}
          <span className={`relative ${idx === i ? 'text-primary-foreground' : 'text-muted-foreground'}`}>{o}</span>
        </span>
      ))}
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeading
        align="split"
        eyebrow="Built for daily commuters"
        title={
          <>
            Everything you need to ride with <Accent>confidence</Accent>
          </>
        }
        subtitle="Daily commutes work best with familiar faces and clear rules. Routiva gives both riders and seekers the controls to decide who they travel with and how."
      />

      <div className="mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-3 md:gap-5">
        {/* Large tile: matching score */}
        <Tile className="md:col-span-2 md:row-span-2">
          <div className="flex h-full flex-col">
            <TileHead
              icon={Sparkles}
              title="Smart, direction-aware matching"
              text="Every possible ride gets a transparent score. You see the best fits first, and the ones that go the wrong way never show up."
            />
            <div className="mt-8 flex flex-1 flex-col items-center gap-8 rounded-3xl bg-background p-6 sm:flex-row sm:items-center">
              <ScoreRing />
              <ul className="w-full flex-1 space-y-4">
                {FACTORS.map((f, i) => (
                  <li key={f.label}>
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-foreground">{f.label}</span>
                      <span className="text-muted-foreground">{f.weight}%</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-secondary">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-primary-deep"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${f.weight * 2.5}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, delay: 0.4 + i * 0.12, ease: EASE }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 text-xs font-semibold text-muted-foreground">How much each factor counts towards the score.</p>
          </div>
        </Tile>

        <Tile delay={0.1}>
          <TileHead icon={ShieldCheck} title="Verified commuters" text="Every account confirms its email before it can offer or request a ride." />
          <div className="mt-5 space-y-2">
            {[
              { icon: MailCheck, label: 'Email verified' },
              { icon: BadgeCheck, label: 'Verified-only matching' }
            ].map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.15 }}
                className="flex items-center gap-2.5 rounded-xl bg-background px-3 py-2.5 text-xs font-bold text-foreground"
              >
                <Icon className="h-4 w-4 text-emerald-600" /> {label}
              </motion.div>
            ))}
          </div>
        </Tile>

        <Tile delay={0.2}>
          <TileHead icon={Users} title="Your comfort, your rules" text="Choose who you match with, including same-gender and women-only options." />
          <PreferenceChips />
        </Tile>

        <Tile delay={0.1}>
          <TileHead icon={MessageCircle} title="In-app chat" text="Agree on the pickup point and timing inside Routiva once a request is accepted." />
          <div className="mt-5 space-y-1.5">
            <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-secondary px-3 py-2 text-xs font-semibold text-foreground">Pickup at the bus stop?</div>
            <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground">Yes, 8:40 works.</div>
          </div>
        </Tile>

        <Tile delay={0.2}>
          <TileHead icon={BadgeIndianRupee} title="Fair cost split" text="Riders set a daily contribution or a fuel split. Seekers see it upfront. No surge, ever." />
          <div className="mt-5 flex flex-wrap items-end justify-between gap-2 rounded-2xl bg-background px-4 py-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Per seat</p>
              <p className="whitespace-nowrap text-2xl font-extrabold text-foreground">
                ₹60<span className="text-xs font-bold text-muted-foreground"> /day</span>
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 whitespace-nowrap px-2.5 py-1 text-[11px] font-bold text-emerald-700">No surge</span>
          </div>
        </Tile>

        <Tile delay={0.3}>
          <TileHead icon={Clock} title="Flexible timing" text="Matches allow for a small window around your departure time, so you never have to be exact." />
          <div className="relative mt-6 h-10">
            <div className="absolute inset-x-0 top-4 h-1.5 rounded-full bg-secondary" />
            <motion.div
              className="absolute top-4 h-1.5 rounded-full bg-primary/50"
              initial={{ left: '50%', right: '50%' }}
              whileInView={{ left: '28%', right: '28%' }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4, ease: EASE }}
            />
            <span className="absolute left-1/2 top-2.5 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-primary bg-card" />
            <span className="absolute left-[28%] top-7 -translate-x-1/2 text-[10px] font-bold text-muted-foreground">8:15</span>
            <span className="absolute left-1/2 top-7 -translate-x-1/2 text-[10px] font-bold text-foreground">8:30</span>
            <span className="absolute left-[72%] top-7 -translate-x-1/2 text-[10px] font-bold text-muted-foreground">8:45</span>
          </div>
        </Tile>
      </div>
    </section>
  );
}

