import React, { useCallback } from 'react';
import { motion } from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1];

/** Fades and lifts its children into view once, when scrolled into the viewport. */
export default function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const Component = motion[as] || motion.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </Component>
  );
}

/** Serif italic accent word used inside headlines. */
export function Accent({ children, className = '' }) {
  return <span className={`font-serif font-normal italic tracking-normal text-primary ${className}`}>{children}</span>;
}

/**
 * Section heading.
 * align="center" stacks everything centred; align="split" puts the title left and the subtitle right on desktop.
 */
export function SectionHeading({ eyebrow, title, subtitle, align = 'center', dark = false }) {
  const titleCls = `text-[2.1rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem] ${
    dark ? 'text-background' : 'text-foreground'
  }`;
  const subCls = `text-base leading-relaxed sm:text-lg ${dark ? 'text-background/70' : 'text-muted-foreground'}`;
  const eyebrowCls = dark ? 'eyebrow !border-background/15 !bg-background/10 !text-accent' : 'eyebrow';

  if (align === 'split') {
    return (
      <div className="mx-auto grid max-w-6xl items-end gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <Reveal>
          {eyebrow && <span className={eyebrowCls}>{eyebrow}</span>}
          <h2 className={`mt-5 ${titleCls}`}>{title}</h2>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.1}>
            <p className={subCls}>{subtitle}</p>
          </Reveal>
        )}
      </div>
    );
  }

  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      {eyebrow && <span className={eyebrowCls}>{eyebrow}</span>}
      <h2 className={`mt-5 ${titleCls}`}>{title}</h2>
      {subtitle && <p className={`mx-auto mt-5 max-w-2xl ${subCls}`}>{subtitle}</p>}
    </Reveal>
  );
}

/** Returns a mousemove handler that feeds the .spotlight CSS effect. */
export function useSpotlight() {
  return useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);
}
