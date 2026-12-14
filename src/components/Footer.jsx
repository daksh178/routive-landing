import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { Accent, EASE } from './Reveal';
import { SERVICE_AREA_LABEL } from '../config/regions';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden px-4 pt-12 sm:px-6">
      {/* Closing call to action */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: EASE }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary via-primary to-primary-deep px-6 py-16 text-center text-primary-foreground sm:px-12 sm:py-20"
      >
        <div aria-hidden="true" className="dot-pattern absolute inset-0 opacity-25" />
        <div aria-hidden="true" className="animate-blob absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/25 blur-3xl" />
        <div aria-hidden="true" className="animate-blob absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-accent/50 blur-3xl [animation-delay:4s]" />
        <h2 className="relative text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Stop commuting <Accent className="!text-primary-foreground">alone.</Accent>
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-base opacity-90 sm:text-lg">
          Your seat-mate is probably already on your road. Join the waitlist and we will connect you as soon as Routiva opens on your route.
        </p>
        <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#waitlist"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-foreground shadow-xl transition-transform hover:scale-[1.03]"
          >
            Join the waitlist <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold opacity-90">
            <MapPin className="h-4 w-4" /> Launching in {SERVICE_AREA_LABEL}
          </span>
        </div>
      </motion.div>

      <div className="mx-auto mt-14 flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <img src="/assets/images/routiva-logo-desktop.png" alt="Routiva" className="h-7 w-auto" />
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-muted-foreground">
          <a href="#how-it-works" className="hover:text-foreground">How it works</a>
          <a href="#matching" className="hover:text-foreground">Matching</a>
          <a href="#features" className="hover:text-foreground">Features</a>
          <a href="#savings" className="hover:text-foreground">Savings</a>
          <a href="#faq" className="hover:text-foreground">FAQ</a>
        </nav>
      </div>
      <p className="mx-auto mt-6 max-w-6xl border-t border-border pt-6 text-center text-xs font-medium text-muted-foreground sm:text-left">
        &copy; {year} Routiva. Smarter daily commutes, made in Gujarat.
      </p>

      {/* Oversized wordmark */}
      <div aria-hidden="true" className="pointer-events-none mx-auto mt-4 max-w-7xl select-none overflow-hidden">
        <motion.p
          initial={{ y: '40%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE }}
          className="translate-y-[18%] bg-gradient-to-b from-primary/25 to-primary/0 bg-clip-text text-center text-[22vw] font-extrabold leading-none tracking-[-0.06em] text-transparent lg:text-[17rem]"
        >
          routiva
        </motion.p>
      </div>
    </footer>
  );
}
