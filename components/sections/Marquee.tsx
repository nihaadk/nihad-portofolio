'use client';

import { useRef } from 'react';
import { marqueeLabel, marqueeWords } from '@/content/marquee';
import { useMotion } from '@/hooks/useMotion';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { cn } from '@/lib/utils';
import type { MarqueeBandProps } from '@/types';

/** One endless row of words; rendered twice so the loop has no gap. */
function Band({ words, className, reverse }: MarqueeBandProps) {
  const items = [...words, ...words];
  return (
    <div
      data-band={reverse ? 'reverse' : 'forward'}
      className={cn('flex w-max py-5 will-change-transform', className)}
    >
      {[0, 1].map(copy => (
        <ul key={copy} aria-hidden={copy === 1 ? 'true' : undefined} className="flex shrink-0">
          {items.map((word, i) => (
            <li
              key={`${copy}-${i}`}
              className="flex items-center gap-8 px-8 text-3xl font-semibold tracking-tight sm:text-5xl"
            >
              <span>{word}</span>
              <span aria-hidden="true" className="text-xl">
                ✦
              </span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/** Endless ticker whose speed follows the scroll velocity. */
export default function Marquee() {
  const scope = useRef<HTMLDivElement>(null);

  useMotion(
    () => {
      const loops = gsap.utils.toArray<HTMLElement>('[data-band]').map(band => {
        const reverse = band.dataset.band === 'reverse';
        return gsap.fromTo(
          band,
          { xPercent: reverse ? -50 : 0 },
          { xPercent: reverse ? 0 : -50, duration: 38, ease: 'none', repeat: -1 },
        );
      });
      ScrollTrigger.create({
        trigger: scope.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: self => {
          const boost = gsap.utils.clamp(1, 7, 1 + Math.abs(self.getVelocity()) / 400);
          loops.forEach(loop => loop.timeScale(boost));
          gsap.to(loops, { timeScale: 1, duration: 1.2, ease: 'power2.out', overwrite: true });
        },
      });
    },
    { scope },
  );

  return (
    <div
      ref={scope}
      aria-label={marqueeLabel}
      className="relative my-10 overflow-hidden border-y border-line"
    >
      <Band words={marqueeWords} className="bg-accent text-bg" />
    </div>
  );
}
