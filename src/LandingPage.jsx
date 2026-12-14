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

function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1400px] overflow-hidden">
      <div className="grid-pattern absolute inset-0" />
      <div className="animate-blob absolute -left-40 -top-24 h-[34rem] w-[34rem] rounded-full bg-primary/20 blur-[120px]" />
      <div className="animate-blob absolute -right-32 top-[8%] h-[30rem] w-[30rem] rounded-full bg-accent/35 blur-[120px] [animation-delay:5s]" />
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
    </div>
  );
}
