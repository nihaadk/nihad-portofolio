'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { cn } from '@/lib/utils';

const ROW_A = [
  'Software Engineering',
  'UX Research',
  'Product Design',
  'Frontend Developer',
  'Software Architecture',
  'Design Systems',
];

function Band({
  words,
  className,
  reverse,
}: {
  words: string[];
  className: string;
  reverse?: boolean;
}) {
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

/** Two crossing tickers; their speed follows the scroll velocity. */
export default function Marquee() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const loops = gsap.utils.toArray<HTMLElement>('[data-band]').map(band =>
          gsap.fromTo(
            band,
            { xPercent: band.dataset.band === 'reverse' ? -50 : 0 },
            {
              xPercent: band.dataset.band === 'reverse' ? 0 : -50,
              duration: 38,
              ease: 'none',
              repeat: -1,
            },
          ),
        );
        ScrollTrigger.create({
          trigger: scope.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: self => {
            const boost = gsap.utils.clamp(1, 7, 1 + Math.abs(self.getVelocity()) / 400);
            loops.forEach(loop => loop.timeScale(boost));
            gsap.to(loops, {
              timeScale: 1,
              duration: 1.2,
              ease: 'power2.out',
              overwrite: true,
            });
          },
        });
      });
    },
    { scope },
  );

  return (
    <div
      ref={scope}
      className="relative my-10 overflow-hidden border-y border-line"
      aria-label="Disciplines and technologies"
    >
      <Band words={ROW_A} className="bg-accent text-bg" />
    </div>
  );
}
