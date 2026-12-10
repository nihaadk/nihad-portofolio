'use client';

import { useRef } from 'react';
import Sketch from '@/components/sketch/Sketch';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { stats } from '@/lib/content';

export default function Stats() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('[data-count]').forEach(el => {
          const end = Number(el.dataset.count);
          const counter = { value: 0 };
          gsap.to(counter, {
            value: end,
            duration: 2.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
            onUpdate: () => {
              el.textContent = Math.round(counter.value).toLocaleString('en-US');
            },
          });
        });
      });
    },
    { scope },
  );

  return (
    <section ref={scope} aria-label="Facts and figures" className="py-16">
      <Sketch seed={7} className="container">
        <ul className="grid grid-cols-2 gap-px overflow-hidden border border-line bg-line lg:grid-cols-4">
          {stats.map(stat => (
            <li
              key={stat.text}
              data-sketch="box"

              className="flex flex-col gap-3 bg-bg p-6 sm:p-8"
            >
              <span className="text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl">
                <span data-count={stat.number}>{stat.number.toLocaleString('en-US')}</span>
                <span className="text-accent">+</span>
              </span>
              <span className="text-sm text-muted">{stat.text}</span>
            </li>
          ))}
        </ul>
      </Sketch>
    </section>
  );
}
