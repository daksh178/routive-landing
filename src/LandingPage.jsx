import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AreasMarquee from './components/AreasMarquee';
import HowItWorks from './components/HowItWorks';
import Concept from './components/Concept';
import Features from './components/Features';
import SavingsCalculator from './components/SavingsCalculator';
import WaitlistForm from './components/WaitlistForm';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1400px] overflow-hidden">
      <div className="grid-pattern absolute inset-0" />
      {/* Soft blobs drawn with radial gradients (no filter: blur) to avoid compositing flicker */}
      <div
        className="animate-blob absolute -left-64 -top-48 h-[50rem] w-[50rem] rounded-full will-change-transform"
        style={{ background: 'radial-gradient(closest-side, color-mix(in oklch, var(--primary) 20%, transparent), transparent)' }}
      />
      <div
        className="animate-blob absolute -right-56 -top-[4%] h-[46rem] w-[46rem] rounded-full will-change-transform [animation-delay:5s]"
        style={{ background: 'radial-gradient(closest-side, color-mix(in oklch, var(--accent) 35%, transparent), transparent)' }}
      />
    </div>
  );
}

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <div className="relative isolate min-h-screen overflow-x-clip">
      <a
        href="#waitlist"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to waitlist form
      </a>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-primary to-primary-deep" />
      <Background />
      <Navbar />
      <main>
        <Hero />
        <AreasMarquee />
        <HowItWorks />
        <Concept />
        <Features />
        <SavingsCalculator />
        <WaitlistForm />
        <FAQ />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
