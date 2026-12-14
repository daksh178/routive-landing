import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Route, BadgeIndianRupee } from 'lucide-react';
import RouteVisual from './RouteVisual';
import { SERVICE_AREA_LABEL } from '../config/regions';

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }
});

const TRUST = [
  { icon: Route, label: 'Route-based matching' },
  { icon: ShieldCheck, label: 'Verified commuters' },
  { icon: BadgeIndianRupee, label: 'Free to join' }
];

export default function Hero() {
  return (
    <section id="top" className="relative px-4 pb-20 pt-32 sm:px-6 sm:pt-40 lg:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <motion.div {...fadeUp(0.1)} className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="text-xs font-bold text-foreground">Early access opening in {SERVICE_AREA_LABEL}</span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.2)}
            className="mt-6 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-[4.1rem]"
          >
            Your daily route,
            <br />
            <span className="text-gradient">shared smartly.</span>
          </motion.h1>

          <motion.p {...fadeUp(0.32)} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
            Routiva connects people who travel the same road every day. Car and bike owners fill their empty seats and split
            fuel costs. Seekers get a dependable daily ride that picks them up along the way, even if they are not going all
            the way to the same place.
          </motion.p>

          <motion.div {...fadeUp(0.44)} className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a href="#waitlist" className="btn-primary group w-full sm:w-auto">
              Join the waitlist
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#how-it-works" className="btn-ghost glass w-full sm:w-auto">
              See how it works
            </a>
          </motion.div>

          <motion.ul {...fadeUp(0.56)} className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <Icon className="h-4 w-4 text-primary" />
                {label}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: -1.5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-md lg:max-w-none"
        >
          <RouteVisual />
        </motion.div>
      </div>
    </section>
  );
}
