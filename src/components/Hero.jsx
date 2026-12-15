import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ShieldCheck, Sparkles, MapPin, Clock, BadgeIndianRupee, CheckCircle2, Route } from 'lucide-react';
import PhoneMockup from './PhoneMockup';
import { EASE } from './Reveal';
import { SERVICE_AREA_LABEL } from '../config/regions';

const DESTINATIONS = ['office', 'college', 'GIFT City', 'SG Highway', 'work'];

/** Real product settings, not marketing numbers. */
const FACTS = [
  { value: '2', label: 'cities at launch', icon: MapPin },
  { value: '3 km', label: 'pickup radius', icon: Route },
  { value: '15 min', label: 'timing window', icon: Clock },
  { value: '₹0', label: 'to join', icon: BadgeIndianRupee }
];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % DESTINATIONS.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex justify-center whitespace-nowrap align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={DESTINATIONS[i]}
          initial={{ y: '60%', opacity: 0, filter: 'blur(8px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-60%', opacity: 0, filter: 'blur(8px)' }}
          transition={{ duration: 0.5, ease: EASE }}
          className="font-serif font-normal italic tracking-normal text-primary"
        >
          {DESTINATIONS[i]}.
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function FloatingCard({ className = '', delay = 0, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={`absolute z-20 ${className}`}
    >
      <div className="glass-strong animate-float rounded-2xl p-3.5" style={{ animationDelay: `${delay}s` }}>
        {children}
      </div>
    </motion.div>
  );
}

function Showcase() {
  const { scrollY } = useScroll();
  const tilt = useTransform(scrollY, [0, 600], [8, 0]);
  const lift = useTransform(scrollY, [0, 600], [0, -40]);

  return (
    <div className="relative mx-auto mt-16 max-w-5xl sm:mt-20" style={{ perspective: 1400 }}>
      {/* Glow + concentric rings behind the phone */}
      {/* Radial gradient instead of filter: blur() — large blur filters flicker in Chrome next to animated layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(closest-side, color-mix(in oklch, var(--primary) 22%, transparent), transparent)' }}
      />
      {[380, 560, 740].map((s, i) => (
        <motion.div
          key={s}
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + i * 0.15, duration: 1.2, ease: EASE }}
          className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/15 sm:block"
          style={{ width: s, height: s }}
        />
      ))}

      {/* Animated route line across the stage */}
      <svg aria-hidden="true" viewBox="0 0 1000 400" className="absolute inset-x-0 top-1/2 hidden h-[400px] w-full -translate-y-1/2 md:block" fill="none">
        {/* The draw-in runs on a mask so it never fights the marching-dash animation
            (both drive stroke-dasharray/offset, which made the line blink) */}
        <defs>
          <mask id="hero-route-reveal" maskUnits="userSpaceOnUse" x="-50" y="0" width="1100" height="400">
            <motion.path
              d="M -20 320 C 180 330, 220 150, 400 170 S 640 330, 800 200 S 960 60, 1020 80"
              stroke="white"
              strokeWidth="12"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.6, ease: 'easeInOut' }}
            />
          </mask>
        </defs>
        <path
          d="M -20 320 C 180 330, 220 150, 400 170 S 640 330, 800 200 S 960 60, 1020 80"
          stroke="var(--primary)"
          strokeOpacity="0.45"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="10 12"
          className="animate-dash"
          mask="url(#hero-route-reveal)"
        />
        <circle r="7" fill="var(--primary)">
          <animateMotion dur="7s" repeatCount="indefinite" path="M -20 320 C 180 330, 220 150, 400 170 S 640 330, 800 200 S 960 60, 1020 80" />
        </circle>
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: EASE }}
        style={{ rotateX: tilt, y: lift }}
        className="relative z-10"
      >
        <PhoneMockup screen="matches" />
      </motion.div>

      {/* Floating UI cards around the phone */}
      <FloatingCard delay={0.9} className="left-0 top-10 hidden sm:block lg:left-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Route className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[11px] font-semibold text-muted-foreground">Your corridor</p>
            <p className="text-sm font-extrabold text-foreground">Nikol to SG Highway</p>
          </div>
        </div>
      </FloatingCard>

      <FloatingCard delay={1.1} className="right-0 top-24 hidden sm:block lg:right-4">
        <div className="flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
            <Sparkles className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 h-3 w-3 animate-ping rounded-full bg-emerald-400" />
          </span>
          <div>
            <p className="text-[11px] font-semibold text-muted-foreground">New match found</p>
            <p className="text-sm font-extrabold text-foreground">96% route fit</p>
          </div>
        </div>
      </FloatingCard>

      <FloatingCard delay={1.3} className="bottom-24 left-2 hidden md:block lg:left-16">
        <p className="text-[11px] font-semibold text-muted-foreground">Fuel split per seat</p>
        <p className="text-2xl font-extrabold text-foreground">
          ₹60<span className="text-sm font-bold text-muted-foreground">/day</span>
        </p>
        <div className="mt-2 flex gap-1">
          {[0, 1, 2].map((i) => (
            <span key={i} className={`h-1.5 w-8 rounded-full ${i < 2 ? 'bg-primary' : 'bg-border'}`} />
          ))}
        </div>
      </FloatingCard>

      <FloatingCard delay={1.5} className="bottom-16 right-2 hidden md:block lg:right-14">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          <div>
            <p className="text-sm font-extrabold text-foreground">Seat confirmed</p>
            <p className="text-[11px] font-semibold text-muted-foreground">Pickup 8:40 AM, Bapunagar</p>
          </div>
        </div>
      </FloatingCard>
    </div>
  );
}

export default function Hero() {
  const words = 'Share your daily ride to'.split(' ');

  return (
    <section id="top" className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pt-40">
      <div className="mx-auto max-w-5xl text-center">
        <motion.a
          href="#waitlist"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/80 p-1 pr-3.5 text-xs font-bold text-foreground shadow-card backdrop-blur transition-colors hover:border-primary/40"
        >
          <span className="whitespace-nowrap rounded-full bg-primary px-2.5 py-1 text-[10px] uppercase tracking-wider text-primary-foreground">Early access</span>
          <span className="whitespace-nowrap"><span className="hidden sm:inline">Now onboarding </span>{SERVICE_AREA_LABEL}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </motion.a>

        <h1 className="mt-7 text-[2.7rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-7xl lg:text-[5.6rem]">
          <span className="block text-balance">
            {words.map((w, i) => (
              <motion.span
                key={w + i}
                initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease: EASE }}
                className="mr-[0.22em] inline-block"
              >
                {w}
              </motion.span>
            ))}
          </span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="block text-[1.12em] leading-[1.05]"
          >
            <RotatingWord />
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Routiva matches people who travel the same road every day. Vehicle owners fill empty seats and split fuel.
          Seekers get a reliable ride that picks them up <strong className="font-bold text-foreground">along the way</strong>, even if
          they get off before the end.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a href="#waitlist" className="btn-primary group w-full !px-7 !py-4 text-base sm:w-auto">
            Get early access
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#how-it-works" className="btn-ghost w-full !px-7 !py-4 text-base sm:w-auto">
            See how it works
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-muted-foreground"
        >
          <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-primary" /> Verified commuters</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Free to join</span>
          <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-primary" /> Takes under a minute</span>
        </motion.p>
      </div>

      <Showcase />

      {/* Fact strip */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative z-20 mx-auto -mt-6 max-w-4xl"
      >
        <dl className="glass-strong grid grid-cols-2 divide-border rounded-3xl sm:grid-cols-4 sm:divide-x">
          {FACTS.map(({ value, label, icon: Icon }) => (
            <div key={label} className="flex flex-col items-center px-4 py-5 text-center">
              <Icon className="h-4 w-4 text-primary" />
              <dt className="order-last mt-1 text-xs font-semibold text-muted-foreground">{label}</dt>
              <dd className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">{value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
