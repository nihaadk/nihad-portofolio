'use client';

import { useRef } from 'react';
import Sketch from '@/components/sketch/Sketch';
import SectionHeading from './SectionHeading';
import { experience } from '@/lib/content';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { cn } from '@/lib/utils';

export default function Experience() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '[data-timeline]',
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-timeline-wrap]',
              start: 'top 70%',
              end: 'bottom 60%',
              scrub: 0.5,
            },
          },
        );
      });
    },
    { scope },
  );

  return (
    <section id="resume" ref={scope} aria-labelledby="resume-title" className="relative py-24">
      <Sketch seed={19} className="container">
        <SectionHeading
          id="resume-title"
          index="05"
          kicker="where I have been"
          title="Experience"
          highlight="Experience"
          note="timeline · newest first"
        />
        <p data-sketch="text" className="mb-16 max-w-2xl text-lg text-muted">
          {experience.description}
        </p>

        <div data-timeline-wrap="" className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[11px] top-0 w-px bg-line md:left-1/2"
          />
          <svg
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-6 overflow-visible md:left-1/2 md:-ml-3"
            preserveAspectRatio="none"
            viewBox="0 0 24 1000"
          >
            <path
              data-timeline=""
              d="M12,0 L12,1000"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
            />
          </svg>

          <ol className="relative space-y-8">
            {experience.items.map((job, i) => {
              const right = i % 2 === 1;
              return (
                <li
                  key={`${job.company}-${job.duration}`}
                  className={cn(
                    'relative pl-10 md:w-1/2 md:pl-0',
                    right ? 'md:ml-auto md:pl-12' : 'md:pr-12',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute left-[5px] top-8 h-3.5 w-3.5 border-2 border-bg bg-accent ring-1 ring-accent',
                      right ? 'md:-left-[7px]' : 'md:left-auto md:-right-[7px]',
                    )}
                  />
                  <article
                    data-sketch="box"
                    className={cn('card card-hover p-6', i === 0 && 'border-accent')}
                  >
                    <p className="font-mono text-xs text-accent">{job.duration}</p>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight">
                      {job.position}
                    </h3>
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-2 text-muted transition-colors hover:text-accent"
                    >
                      {job.company} ↗
                    </a>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </Sketch>
    </section>
  );
}
