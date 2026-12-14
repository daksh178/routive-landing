import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SERVICE_AREA_LABEL } from '../config/regions';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative px-4 pb-10 pt-12 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12"
      >
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/20 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-accent/40 blur-3xl animate-blob [animation-delay:4s]" />
        <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">Stop commuting alone.</h2>
        <p className="relative mx-auto mt-3 max-w-xl text-base opacity-90">
          Join the people already waiting for Routiva in {SERVICE_AREA_LABEL}.
        </p>
        <a
          href="#waitlist"
          className="relative mt-7 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-3.5 text-sm font-bold text-foreground shadow-lg transition-transform hover:scale-[1.03]"
        >
          Join the waitlist <ArrowRight className="h-4 w-4" />
        </a>
      </motion.div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
        <img src="/assets/images/routiva-logo-desktop.png" alt="Routiva" className="h-7 w-auto" />
        <p className="text-center text-xs font-medium text-muted-foreground">
          &copy; {year} Routiva. Smarter daily commutes, made in Gujarat.
        </p>
        <nav aria-label="Footer" className="flex gap-5 text-xs font-semibold text-muted-foreground">
          <a href="#how-it-works" className="hover:text-foreground">How it works</a>
          <a href="#faq" className="hover:text-foreground">FAQ</a>
          <a href="#waitlist" className="hover:text-foreground">Waitlist</a>
        </nav>
      </div>
    </footer>
  );
}
