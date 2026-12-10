'use client';

import { useRef } from 'react';
import Sketch from '@/components/sketch/Sketch';
import { stats, statsLabel } from '@/content/stats';
import { useMotion } from '@/hooks/useMotion';
import { gsap } from '@/lib/gsap';

const format = (value: number) => value.toLocaleString('en-US');

export default function Stats() {
  const scope = useRef<HTMLElement>(null);

  // every number counts up from 0 when it scrolls into view
  useMotion(
    () => {
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach(el => {
        const counter = { value: 0 };
        gsap.to(counter, {
          value: Number(el.dataset.count),
          duration: 2.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          onUpdate: () => {
            el.textContent = format(Math.round(counter.value));
          },
        });
      });
    },
    { scope },
  );

  return (
    <section ref={scope} aria-label={statsLabel} className="py-16">
      <Sketch seed={7} className="container">
        <ul className="grid grid-cols-2 gap-px overflow-hidden border border-line bg-line lg:grid-cols-4">
          {stats.map(stat => (
            <li
              key={stat.label}
              data-sketch="box"
              className="flex flex-col gap-3 bg-bg p-5 sm:p-8"
            >
              <span className="text-[clamp(1.75rem,8.5vw,3.75rem)] lg:text-[clamp(2.5rem,4vw,3.75rem)] font-semibold leading-none tracking-tight tabular-nums">
                <span data-count={stat.value}>{format(stat.value)}</span>
                <span className="text-accent">+</span>
              </span>
              <span className="text-sm text-muted">{stat.label}</span>
            </li>
          ))}
        </ul>
      </Sketch>
    </section>
  );
}
