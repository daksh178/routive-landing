import React from 'react';
import { motion } from 'framer-motion';
import { Car, User, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from './Reveal';

const GROUPS = [
  {
    icon: Car,
    tag: 'For vehicle owners',
    title: 'Drive the same way. Spend less on fuel.',
    points: [
      'Offer the empty seats in your car or bike on the trip you already make',
      'Choose who rides with you: verified only, gender preference, seats',
      'Set a fair daily contribution or a petrol split'
    ]
  },
  {
    icon: User,
    tag: 'For seekers',
    title: 'A daily ride that comes your way.',
    points: [
      'Get picked up on the rider’s route, close to home',
      'Same people, same time, every working day',
      'Usually far cheaper than a cab or auto every day'
    ]
  }
];

export default function Audience() {
  return (
    <section className="relative px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Built for both sides"
        title="Whether you drive or need a ride"
        subtitle="Every match is good for both people: the rider recovers costs, the seeker gets a reliable seat."
      />
      <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
        {GROUPS.map(({ icon: Icon, tag, title, points }, i) => (
          <motion.article
            key={tag}
            initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="glass relative overflow-hidden rounded-3xl p-7 sm:p-8"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/15 blur-3xl" />
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <Icon className="h-6 w-6" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">{tag}</span>
            </div>
            <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-foreground">{title}</h3>
            <ul className="mt-5 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
