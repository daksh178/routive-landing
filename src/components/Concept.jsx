import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Car, User } from 'lucide-react';
import Reveal, { SectionHeading } from './Reveal';

const STOPS = ['Naroda', 'Bapunagar', 'Shahibaug', 'Income Tax', 'Gurukul', 'Thaltej'];

function Track({ highlightFrom, highlightTo, valid }) {
  const step = 100 / (STOPS.length - 1);
  const left = Math.min(highlightFrom, highlightTo) * step;
  const width = Math.abs(highlightTo - highlightFrom) * step;
  const color = valid ? 'bg-emerald-500' : 'bg-red-400';

  return (
    <div className="relative px-2 pb-8 pt-3">
      <div className="relative h-2 rounded-full bg-border">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-primary/40"
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />
        <motion.div
          className={`absolute inset-y-0 rounded-full ${color}`}
          style={{ left: `${left}%` }}
          initial={{ width: 0 }}
          whileInView={{ width: `${width}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.9, ease: 'easeOut' }}
        />
        {STOPS.map((s, i) => {
          const active = i === highlightFrom || i === highlightTo;
          return (
            <div key={s} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${i * step}%` }}>
              <div
                className={`h-4 w-4 rounded-full border-[3px] bg-card ${
                  active ? (valid ? 'border-emerald-500' : 'border-red-400') : 'border-primary'
                }`}
              />
              <span
                className={`absolute left-1/2 top-6 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold sm:text-xs ${
                  active ? 'text-foreground' : 'text-muted-foreground'
                } ${i % 2 === 1 ? 'hidden sm:block' : ''}`}
              >
                {s}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Concept() {
  return (
    <section id="concept" className="relative px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Why Routiva is different"
        title={
          <>
            Same route does <span className="text-gradient">not</span> mean same destination
          </>
        }
        subtitle="Most carpool apps only match people going from the same place to the same place. Routiva matches anyone whose trip fits inside a rider's route, in the right direction."
      />

      <div className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-2">
        <Reveal delay={0.1} className="glass rounded-3xl p-6 sm:p-7">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
              <Check className="h-3.5 w-3.5" /> Match
            </span>
            <span className="text-xs font-semibold text-muted-foreground">Seeker rides part of the route</span>
          </div>
          <div className="mt-5 space-y-1 text-sm">
            <p className="flex items-center gap-2 font-semibold text-foreground">
              <Car className="h-4 w-4 text-primary" /> Rider: Naroda to Thaltej
            </p>
            <p className="flex items-center gap-2 font-semibold text-foreground">
              <User className="h-4 w-4 text-emerald-600" /> Seeker: Bapunagar to Gurukul
            </p>
          </div>
          <div className="mt-6">
            <Track highlightFrom={1} highlightTo={4} valid />
          </div>
        </Reveal>

        <Reveal delay={0.25} className="glass rounded-3xl p-6 sm:p-7">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-600">
              <X className="h-3.5 w-3.5" /> No match
            </span>
            <span className="text-xs font-semibold text-muted-foreground">Seeker goes the opposite way</span>
          </div>
          <div className="mt-5 space-y-1 text-sm">
            <p className="flex items-center gap-2 font-semibold text-foreground">
              <Car className="h-4 w-4 text-primary" /> Rider: Naroda to Thaltej
            </p>
            <p className="flex items-center gap-2 font-semibold text-foreground">
              <User className="h-4 w-4 text-red-500" /> Seeker: Gurukul to Bapunagar
            </p>
          </div>
          <div className="mt-6">
            <Track highlightFrom={4} highlightTo={1} valid={false} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
