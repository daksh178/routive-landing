import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, MapPin, Navigation } from 'lucide-react';

// Illustrative corridor (east to west Ahmedabad). Q-curve endpoints are exact stop positions.
const STOPS = [
  { x: 40, y: 235, label: 'Nikol', role: 'start' },
  { x: 120, y: 185, label: 'Bapunagar', role: 'pickup' },
  { x: 225, y: 140, label: 'CG Road', role: 'drop' },
  { x: 355, y: 60, label: 'Thaltej', role: 'end' }
];
const RIDER_PATH = 'M40 235 Q 80 200 120 185 Q 175 165 225 140 Q 300 105 355 60';
const SEEKER_PATH = 'M120 185 Q 175 165 225 140';

export default function RouteVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="relative">
      <div className="glass-strong relative overflow-hidden rounded-[2rem] p-4 sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-bold text-foreground">Live route match</span>
          </div>
          <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-bold text-secondary-foreground">Mon to Fri, 8:30 AM</span>
        </div>

        <svg viewBox="0 0 400 290" className="h-auto w-full" role="img" aria-label="A rider drives from Nikol to Thaltej and picks up a seeker at Bapunagar who gets off at CG Road">
          <defs>
            <linearGradient id="routeGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Rider full route */}
          <path d={RIDER_PATH} fill="none" stroke="var(--border)" strokeWidth="14" strokeLinecap="round" />
          <motion.path
            d={RIDER_PATH}
            fill="none"
            stroke="url(#routeGrad)"
            strokeWidth="6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.4 }}
          />
          <path d={RIDER_PATH} fill="none" stroke="white" strokeWidth="1.5" strokeDasharray="4 8" className="animate-dash" opacity="0.9" />

          {/* Seeker's part of the journey */}
          <motion.path
            d={SEEKER_PATH}
            fill="none"
            stroke="oklch(62% 0.17 160)"
            strokeWidth="7"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: 'easeOut', delay: 2.2 }}
          />

          {/* Stops */}
          {STOPS.map((s, i) => {
            const isSeeker = s.role === 'pickup' || s.role === 'drop';
            return (
              <motion.g
                key={s.label}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.6 + i * 0.35 }}
                style={{ transformOrigin: `${s.x}px ${s.y}px` }}
              >
                <circle cx={s.x} cy={s.y} r={isSeeker ? 11 : 9} fill="white" stroke={isSeeker ? 'oklch(62% 0.17 160)' : 'var(--primary)'} strokeWidth="4" />
                <text
                  x={s.x + (s.role === 'end' ? -12 : 14)}
                  y={s.y + (s.role === 'end' ? -16 : 22)}
                  textAnchor={s.role === 'end' ? 'end' : 'start'}
                  className="fill-current text-foreground"
                  style={{ fontSize: 12, fontWeight: 700 }}
                >
                  {s.label}
                </text>
              </motion.g>
            );
          })}

          {/* Moving vehicle */}
          {!reduce && (
            <g>
              <circle r="8" fill="var(--primary)" stroke="white" strokeWidth="3">
                <animateMotion dur="7s" repeatCount="indefinite" path={RIDER_PATH} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
              </circle>
            </g>
          )}
        </svg>

        <div className="mt-2 grid grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-2xl border border-border bg-card/70 p-3">
            <div className="flex items-center gap-1.5 font-bold text-primary">
              <Navigation className="h-3.5 w-3.5" /> Rider
            </div>
            <p className="mt-1 font-semibold text-foreground">Nikol to Thaltej</p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3">
            <div className="flex items-center gap-1.5 font-bold text-emerald-700">
              <MapPin className="h-3.5 w-3.5" /> Seeker
            </div>
            <p className="mt-1 font-semibold text-foreground">Bapunagar to CG Road</p>
          </div>
        </div>
      </div>

      {/* Floating glass chips */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: 10 }}
        animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
        transition={{ opacity: { delay: 2.8, duration: 0.5 }, x: { delay: 2.8, duration: 0.5 }, y: { delay: 3.3, duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
        className="glass absolute -right-2 -top-5 flex items-center gap-2 rounded-2xl px-3.5 py-2.5 sm:-right-6"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Match score</p>
          <p className="text-sm font-extrabold text-foreground">96% on route</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 3.2, duration: 0.5 }, x: { delay: 3.2, duration: 0.5 }, y: { delay: 3.7, duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
        className="glass absolute -bottom-6 -left-2 rounded-2xl px-3.5 py-2.5 sm:-left-8"
      >
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Pickup</p>
        <p className="text-sm font-extrabold text-foreground">On the way, 0.4 km</p>
      </motion.div>
    </div>
  );
}
