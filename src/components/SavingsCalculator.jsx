import React, { useEffect, useMemo, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { Car, User, ArrowRight, Info, CheckCircle2 } from 'lucide-react';
import { SectionHeading, Accent, EASE } from './Reveal';

/* Stated assumptions. Shown to the visitor so the result reads as an estimate. */
const PETROL_PER_LITRE = 95;
const CAR_KM_PER_LITRE = 15;
const AUTO_CAB_PER_KM = 16;

const ROLES = {
  rider: {
    label: 'I drive',
    icon: Car,
    headline: 'Back in your pocket every month',
    perks: ['Offer seats on the trip you already make', 'Choose who rides with you', 'Set a fair daily contribution']
  },
  seeker: {
    label: 'I need a ride',
    icon: User,
    headline: 'Saved compared with a daily auto or cab',
    perks: ['Picked up along the rider’s route', 'Same people, same time, every day', 'Cost shown before you connect']
  }
};

const inr = (n) => `₹${Math.max(0, Math.round(n)).toLocaleString('en-IN')}`;

function AnimatedAmount({ value }) {
  const spring = useSpring(value, { stiffness: 90, damping: 20 });
  const text = useTransform(spring, (v) => inr(v));
  useEffect(() => {
    spring.set(value);
  }, [spring, value]);
  return <motion.span>{text}</motion.span>;
}

function Slider({ id, label, value, min, max, step = 1, suffix, onChange }) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-semibold text-background/70">{label}</label>
        <span className="text-lg font-extrabold text-background">
          {value}
          <span className="ml-1 text-xs font-bold text-background/60">{suffix}</span>
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-3"
        style={{ '--fill': `${fill}%` }}
      />
    </div>
  );
}

export default function SavingsCalculator() {
  const [role, setRole] = useState('rider');
  const [km, setKm] = useState(18);
  const [people, setPeople] = useState(2);
  const [days, setDays] = useState(22);

  const { monthly, cost, shared } = useMemo(() => {
    const monthlyKm = km * 2 * days;
    const fuel = (monthlyKm / CAR_KM_PER_LITRE) * PETROL_PER_LITRE;
    const perPerson = fuel / (people + 1);
    if (role === 'rider') {
      return { monthly: fuel - perPerson, cost: fuel, shared: perPerson };
    }
    const auto = monthlyKm * AUTO_CAB_PER_KM;
    return { monthly: auto - perPerson, cost: auto, shared: perPerson };
  }, [role, km, people, days]);

  const meta = ROLES[role];

  return (
    <section id="savings" className="relative px-3 py-12 sm:px-6">
      <div className="noise relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-foreground px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
        {/* Background art */}
        <div aria-hidden="true" className="dot-pattern absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div aria-hidden="true" className="animate-blob absolute -left-24 -top-24 h-96 w-96 rounded-full bg-primary/40 blur-[120px]" />
        <div aria-hidden="true" className="animate-blob absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-primary-deep/40 blur-[120px] [animation-delay:6s]" />

        <div className="relative">
          <SectionHeading
            dark
            eyebrow="Savings calculator"
            title={
              <>
                See what sharing your route is <Accent className="text-accent">worth</Accent>
              </>
            }
            subtitle="Move the sliders to estimate your monthly savings. Both sides win: riders recover fuel costs, seekers pay far less than a daily auto or cab."
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: EASE }}
            className="mx-auto mt-14 grid max-w-5xl gap-5 lg:grid-cols-[1.1fr_1fr]"
          >
            {/* Inputs */}
            <div className="rounded-[2rem] border border-background/10 bg-background/[0.06] p-6 backdrop-blur-xl sm:p-8">
              <div role="radiogroup" aria-label="Your role" className="grid grid-cols-2 gap-1 rounded-full bg-background/10 p-1">
                {Object.entries(ROLES).map(([key, r]) => (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={role === key}
                    onClick={() => setRole(key)}
                    className="relative flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-3 text-xs font-bold sm:px-4 sm:text-sm"
                  >
                    {role === key && (
                      <motion.span layoutId="calc-role" className="absolute inset-0 rounded-full bg-primary shadow-glow" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                    )}
                    <r.icon className={`relative h-4 w-4 ${role === key ? 'text-primary-foreground' : 'text-background/70'}`} />
                    <span className={`relative ${role === key ? 'text-primary-foreground' : 'text-background/70'}`}>{r.label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-8 space-y-7">
                <Slider id="calc-km" label="One-way distance" value={km} min={3} max={45} suffix="km" onChange={setKm} />
                <Slider
                  id="calc-people"
                  label={role === 'rider' ? 'Seats you share' : 'Others sharing the ride'}
                  value={people}
                  min={1}
                  max={4}
                  suffix={people === 1 ? 'person' : 'people'}
                  onChange={setPeople}
                />
                <Slider id="calc-days" label="Commute days per month" value={days} min={8} max={26} suffix="days" onChange={setDays} />
              </div>
            </div>

            {/* Result */}
            <div className="relative flex flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary to-primary-deep p-6 text-primary-foreground shadow-glow-lg sm:p-8">
              <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/15 blur-2xl" />
              <p className="relative text-sm font-bold opacity-90">{meta.headline}</p>
              <p className="relative mt-2 text-5xl font-extrabold tracking-tight sm:text-6xl" aria-live="polite">
                <AnimatedAmount value={monthly} />
              </p>
              <p className="relative mt-1 text-sm font-semibold opacity-80">
                per month, about <AnimatedAmount value={monthly * 12} /> a year
              </p>

              <dl className="relative mt-6 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-white/15 p-3.5">
                  <dt className="text-xs font-semibold opacity-80">{role === 'rider' ? 'Fuel alone' : 'Auto or cab alone'}</dt>
                  <dd className="mt-0.5 text-lg font-extrabold">{inr(cost)}</dd>
                </div>
                <div className="rounded-2xl bg-white/15 p-3.5">
                  <dt className="text-xs font-semibold opacity-80">Your share on Routiva</dt>
                  <dd className="mt-0.5 text-lg font-extrabold">{inr(shared)}</dd>
                </div>
              </dl>

              <ul className="relative mt-6 space-y-2">
                {meta.perks.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm font-semibold">
                    <CheckCircle2 className="h-4 w-4 shrink-0" /> {p}
                  </li>
                ))}
              </ul>

              <a
                href="#waitlist"
                className="relative mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-foreground transition-transform hover:scale-[1.02]"
              >
                Start saving <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <p className="mx-auto mt-6 flex max-w-3xl items-start justify-center gap-2 text-center text-xs leading-relaxed text-background/60">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Estimate only. Assumes a round trip each day, petrol at ₹{PETROL_PER_LITRE}/litre, a car doing {CAR_KM_PER_LITRE} km/litre,
            auto or cab fares around ₹{AUTO_CAB_PER_KM}/km, and fuel split equally between everyone in the car.
          </p>
        </div>
      </div>
    </section>
  );
}
