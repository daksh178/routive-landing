import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { SERVICE_REGIONS } from '../config/regions';

const ROW_A = ['Nikol', 'Naroda', 'Bapunagar', 'Maninagar', 'Vastral', 'CG Road', 'Navrangpura', 'Satellite', 'Prahlad Nagar'];
const ROW_B = ['SG Highway', 'Bopal', 'Thaltej', 'Gota', 'Chandkheda', 'Infocity', 'GIFT City', 'Sargasan', 'Kudasan'];

function Row({ items, reverse = false, icon: Icon }) {
  const doubled = [...items, ...items];
  return (
    <div className={`flex w-max gap-3 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
      {doubled.map((a, i) => (
        <span
          key={`${a}-${i}`}
          aria-hidden={i >= items.length}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-5 py-2.5 text-sm font-bold text-foreground shadow-card"
        >
          <Icon className="h-3.5 w-3.5 text-primary" />
          {a}
        </span>
      ))}
    </div>
  );
}

export default function AreasMarquee() {
  const planned = SERVICE_REGIONS.filter((r) => !r.enabled).map((r) => r.name);

  return (
    <section aria-label="Areas covered" className="relative py-16">
      <p className="mb-7 text-center text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
        Mapping daily corridors across Ahmedabad and Gandhinagar
        {planned.length > 0 && <span className="hidden sm:inline">. {planned.join(', ')} next</span>}
      </p>
      <div className="pause-on-hover relative space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <Row items={ROW_A} icon={MapPin} />
        <Row items={ROW_B} icon={Navigation} reverse />
      </div>
    </section>
  );
}
