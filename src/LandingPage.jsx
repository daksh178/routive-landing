import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AreasMarquee from './components/AreasMarquee';
import HowItWorks from './components/HowItWorks';
import Concept from './components/Concept';
import Audience from './components/Audience';
import Safety from './components/Safety';
import WaitlistForm from './components/WaitlistForm';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-pattern absolute inset-0 opacity-60" />
      <div className="animate-blob absolute -left-32 top-[-8%] h-[28rem] w-[28rem] rounded-full bg-primary/25 blur-[110px]" />
      <div className="animate-blob absolute right-[-10%] top-[20%] h-[26rem] w-[26rem] rounded-full bg-accent/40 blur-[110px] [animation-delay:5s]" />
      <div className="animate-blob absolute bottom-[-10%] left-[25%] h-[30rem] w-[30rem] rounded-full bg-primary/15 blur-[120px] [animation-delay:9s]" />
    </div>
  );
}

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <div className="relative isolate min-h-screen">
      <a
        href="#waitlist"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to waitlist form
      </a>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-primary" />
      <Background />
      <Navbar />
      <main>
        <Hero />
        <AreasMarquee />
        <HowItWorks />
        <Concept />
        <Audience />
        <Safety />
        <WaitlistForm />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
