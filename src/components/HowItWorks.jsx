import React from 'react';
import { motion } from 'framer-motion';
import { Route, Sparkles, MessageCircle } from 'lucide-react';
import { SectionHeading } from './Reveal';

const STEPS = [
  {
    icon: Route,
    title: 'Add your daily route',
    text: 'Set your start, destination, the stops you pass and your usual time. It takes about a minute and you only do it once.'
  },
  {
    icon: Sparkles,
    title: 'Get matched along the way',
    text: 'Routiva finds people whose pickup and drop sit on your route, in the right direction, on the same days and around the same time.'
  },
  {
    icon: MessageCircle,
    title: 'Connect and ride together',
    text: 'Send a request, chat in the app to agree on the exact pickup point, and share the ride every day. Costs are split fairly.'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="How it works"
        title="Three steps to a better commute"
        subtitle="No more waiting for cabs or driving with empty seats. Routiva turns the route you already take into a shared ride."
      />

      <div className="relative mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">
        {/* Connecting line on desktop */}
        <motion.div
          aria-hidden="true"
          className="absolute left-[16%] right-[16%] top-12 hidden h-px origin-left bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 md:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="glass group relative rounded-3xl p-7"
          >
            <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-glow transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
              <Icon className="h-6 w-6" />
            </div>
            <span className="absolute right-6 top-6 text-5xl font-extrabold text-primary/10">0{i + 1}</span>
            <h3 className="mt-6 text-xl font-bold text-foreground">{title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
