import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Car, User, MapPin, Navigation, Clock, CalendarDays, ShieldCheck, Send, Check, Sparkles, ChevronRight, Bike
} from 'lucide-react';

/* Illustrative app screens shown inside the phone. Names and values are sample data for the mockup. */

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 pb-1 pt-3 text-[10px] font-bold text-foreground">
      <span>8:24</span>
      <span className="flex items-center gap-1">
        <span className="h-1.5 w-3 rounded-sm bg-foreground" />
        <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
      </span>
    </div>
  );
}

function RouteScreen() {
  const stops = [
    { name: 'Nikol, Shivalik Heights', tag: 'Start', icon: Navigation },
    { name: 'Bapunagar Cross Road', tag: 'Stop 1' },
    { name: 'Income Tax Circle', tag: 'Stop 2' },
    { name: 'Gurukul Road', tag: 'Stop 3' },
    { name: 'SG Highway, Thaltej', tag: 'Office', icon: MapPin }
  ];
  return (
    <div className="space-y-3 px-4">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Step 1 of 4</p>
        <p className="text-sm font-extrabold text-foreground">Your daily route</p>
      </div>
      <div className="rounded-2xl border border-border bg-card p-3">
        {stops.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.12 }}
            className="relative flex items-center gap-2.5 py-1.5"
          >
            {i < stops.length - 1 && <span className="absolute left-[7px] top-6 h-full w-0.5 bg-primary/30" />}
            <span
              className={`relative z-10 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                s.icon ? 'bg-primary text-primary-foreground' : 'border-2 border-primary bg-card'
              }`}
            >
              {s.icon && <s.icon className="h-2.5 w-2.5" />}
            </span>
            <span className="min-w-0 flex-1 truncate text-[11px] font-bold text-foreground">{s.name}</span>
            <span className="text-[9px] font-bold text-muted-foreground">{s.tag}</span>
          </motion.div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-border bg-card p-2.5">
          <Clock className="h-3.5 w-3.5 text-primary" />
          <p className="mt-1 text-[9px] font-semibold text-muted-foreground">Leaves at</p>
          <p className="text-xs font-extrabold text-foreground">8:30 AM</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-2.5">
          <CalendarDays className="h-3.5 w-3.5 text-primary" />
          <p className="mt-1 text-[9px] font-semibold text-muted-foreground">Days</p>
          <p className="text-xs font-extrabold text-foreground">Mon to Fri</p>
        </div>
      </div>
      <div className="flex items-center justify-center gap-1.5 rounded-xl bg-primary py-2.5 text-[11px] font-bold text-primary-foreground">
        Save route <ChevronRight className="h-3.5 w-3.5" />
      </div>
    </div>
  );
}

const MATCHES = [
  { initials: 'RP', name: 'Riya P.', role: 'Seeker', route: 'Bapunagar to Gurukul', score: 96, detour: '0.3 km', icon: User },
  { initials: 'KS', name: 'Karan S.', role: 'Seeker', route: 'Naroda to Thaltej', score: 91, detour: '0.8 km', icon: User },
  { initials: 'AM', name: 'Anjali M.', role: 'Seeker', route: 'Shahibaug to Income Tax', score: 87, detour: '1.2 km', icon: User }
];

function MatchesScreen() {
  return (
    <div className="space-y-3 px-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold text-muted-foreground">Good morning</p>
          <p className="text-sm font-extrabold text-foreground">3 matches on your route</p>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary">
          <Sparkles className="h-4 w-4" />
        </span>
      </div>

      <div className="flex items-center gap-2 rounded-xl bg-secondary px-3 py-2">
        <Car className="h-3.5 w-3.5 text-primary" />
        <span className="truncate text-[10px] font-bold text-foreground">Nikol to SG Highway</span>
        <span className="ml-auto text-[10px] font-bold text-muted-foreground">8:30 AM</span>
      </div>

      {MATCHES.map((m, i) => (
        <motion.div
          key={m.name}
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.25 + i * 0.18, type: 'spring', stiffness: 260, damping: 22 }}
          className={`rounded-2xl border bg-card p-3 ${i === 0 ? 'border-primary shadow-glow' : 'border-border'}`}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-deep text-[10px] font-extrabold text-white">
              {m.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 text-[11px] font-extrabold text-foreground">
                {m.name} <ShieldCheck className="h-3 w-3 text-emerald-600" />
              </p>
              <p className="truncate text-[9px] font-semibold text-muted-foreground">{m.route}</p>
            </div>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700">{m.score}%</span>
          </div>
          {i === 0 && (
            <div className="mt-2.5 flex items-center gap-2">
              <span className="text-[9px] font-semibold text-muted-foreground">Pickup {m.detour} from route</span>
              <span className="ml-auto rounded-lg bg-primary px-2.5 py-1 text-[9px] font-bold text-primary-foreground">Connect</span>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function ChatScreen() {
  const msgs = [
    { me: false, text: 'Hi! I can pick you up at Bapunagar Cross Road at 8:40.' },
    { me: true, text: 'Perfect, I will be near the bus stop.' },
    { me: false, text: 'Great. Grey Swift, GJ 01 plate. See you!' }
  ];
  return (
    <div className="flex h-full flex-col px-4">
      <div className="flex items-center gap-2.5 border-b border-border pb-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-deep text-[10px] font-extrabold text-white">
          DS
        </span>
        <div>
          <p className="flex items-center gap-1 text-[11px] font-extrabold text-foreground">
            Dev S. <ShieldCheck className="h-3 w-3 text-emerald-600" />
          </p>
          <p className="text-[9px] font-semibold text-emerald-600">Ride confirmed, Mon to Fri</p>
        </div>
      </div>
      <div className="flex-1 space-y-2 py-3">
        {msgs.map((m, i) => (
          <motion.div
            key={m.text}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.45 }}
            className={`max-w-[85%] rounded-2xl px-3 py-2 text-[10px] font-semibold leading-snug ${
              m.me ? 'ml-auto rounded-br-md bg-primary text-primary-foreground' : 'rounded-bl-md bg-secondary text-foreground'
            }`}
          >
            {m.text}
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="flex items-center gap-1.5 text-[9px] font-bold text-muted-foreground"
        >
          <Check className="h-3 w-3 text-emerald-600" /> Seen
        </motion.div>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pl-3 pr-1.5">
        <span className="flex-1 text-[10px] text-muted-foreground">Message</span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Send className="h-3 w-3" />
        </span>
      </div>
    </div>
  );
}

const SCREENS = { route: RouteScreen, matches: MatchesScreen, chat: ChatScreen };

/** iPhone-style frame. `screen` is one of route | matches | chat. */
export default function PhoneMockup({ screen = 'matches', className = '' }) {
  const Screen = SCREENS[screen] || MatchesScreen;
  return (
    <div
      className={`relative mx-auto aspect-[9/19] w-[260px] rounded-[2.8rem] bg-foreground p-[9px] shadow-[0_40px_80px_-24px_rgba(90,40,5,0.45),0_0_0_1px_rgba(255,255,255,0.08)_inset] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2.25rem] bg-background">
        {/* Dynamic island */}
        <div className="absolute left-1/2 top-2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-foreground" />
        <StatusBar />
        <div className="flex items-center justify-between px-5 pb-3 pt-3">
          <img src="/assets/images/routiva-logo-desktop.png" alt="" className="h-4 w-auto" />
          <span className="flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-[9px] font-bold text-foreground">
            <Bike className="h-3 w-3 text-primary" /> 2 seats
          </span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="h-[calc(100%-5.5rem)]"
          >
            <Screen />
          </motion.div>
        </AnimatePresence>
        <div className="absolute bottom-1.5 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-foreground/80" />
      </div>
    </div>
  );
}
