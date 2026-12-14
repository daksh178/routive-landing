import React from 'react';
import { MapPin } from 'lucide-react';
import { SERVICE_REGIONS } from '../config/regions';

const AREAS = [
  'Nikol', 'Naroda', 'Bapunagar', 'Maninagar', 'Vastral', 'CG Road', 'Navrangpura', 'Satellite',
  'Prahlad Nagar', 'SG Highway', 'Bopal', 'Thaltej', 'Gota', 'Chandkheda', 'Infocity', 'GIFT City',
  'Sargasan', 'Kudasan'
];

export default function AreasMarquee() {
  const planned = SERVICE_REGIONS.filter((r) => !r.enabled).map((r) => r.name);
  const row = [...AREAS, ...AREAS];

  return (
    <section aria-label="Areas covered" className="relative py-10">
      <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
        Mapping daily corridors across Ahmedabad and Gandhinagar
        {planned.length > 0 && <span className="hidden sm:inline">, with {planned.join(', ')} next</span>}
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="animate-marquee flex w-max gap-3">
          {row.map((a, i) => (
            <span
              key={`${a}-${i}`}
              aria-hidden={i >= AREAS.length}
              className="glass inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-foreground"
            >
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {a}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
