import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, BadgeCheck, Users, MessageCircle } from 'lucide-react';
import { SectionHeading } from './Reveal';

const ITEMS = [
  { icon: ShieldCheck, title: 'Verified sign-up', text: 'Every account confirms its email before it can request or offer a ride.' },
  { icon: BadgeCheck, title: 'Verified-only option', text: 'Prefer to ride only with verified commuters? Turn it on for your route.' },
  { icon: Users, title: 'Gender preferences', text: 'Choose same-gender or women-only matching for complete peace of mind.' },
  { icon: MessageCircle, title: 'In-app chat', text: 'Coordinate pickup points and timing inside Routiva once a request is accepted.' }
];

export default function Safety() {
  return (
    <section id="safety" className="relative px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Trust and safety"
        title="Ride with people you can trust"
        subtitle="Daily commutes work best with familiar faces. Routiva gives you the controls to choose who you travel with."
      />
      <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, title, text }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -5 }}
            className="glass rounded-3xl p-6"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-primary">
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-base font-bold text-foreground">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
