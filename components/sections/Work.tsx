'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { BsArrowUpRight, BsGithub } from 'react-icons/bs';
import LinkButton from '@/components/LinkButton';
import Sketch from '@/components/sketch/Sketch';
import SectionHeading from './SectionHeading';
import { projects } from '@/lib/content';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

export default function Work() {
  const scope = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [horizontal, setHorizontal] = useState<gsap.core.Animation | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const el = track.current;
        if (!el || !pin.current) return;
        const distance = () => Math.max(el.scrollWidth - window.innerWidth, 0);
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pin.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.to('[data-work-progress]', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: pin.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: true,
          },
        });
        setHorizontal(tween);
        return () => setHorizontal(null);
      });
    },
    { scope },
  );

  return (
    <section id="work" ref={scope} aria-labelledby="work-title" className="relative pt-24">
      <Sketch seed={29} className="container">
        <SectionHeading
          id="work-title"
          index="07"
          kicker="selected projects"
          title="Selected work"
          highlight="work"
          note="scrolls sideways →"
          className="mb-6"
        />
      </Sketch>

      <div
        ref={pin}
        className="relative overflow-hidden lg:flex lg:h-screen lg:flex-col lg:justify-center"
      >
        <div className="container hidden lg:block">
          <div className="mb-8 flex items-center gap-4 font-mono text-xs text-muted">
            <span>01</span>
            <div className="h-px flex-1 bg-line">
              <div data-work-progress="" className="h-px origin-left scale-x-0 bg-accent" />
            </div>
            <span>0{projects.length}</span>
          </div>
        </div>

        <div
          ref={track}
          className="container flex flex-col gap-16 pb-24 lg:mx-0 lg:w-max lg:max-w-none lg:flex-row lg:gap-16 lg:pb-0 lg:pl-[max(20px,calc((100vw-1320px)/2+20px))] lg:pr-[10vw]"
        >
          {projects.map((project, i) => (
            <Sketch
              key={project.index}
              seed={31 + i}
              containerAnimation={horizontal}
              className="lg:w-[min(78vw,1100px)] lg:shrink-0"
            >
              <article className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
                <div
                  data-sketch="image"
                  className="group overflow-hidden border border-line bg-night shadow-2xl shadow-black/20"
                >
                  <div className="flex items-center gap-3 border-b border-fg/10 bg-fg/[0.04] px-4 py-2.5">
                    <span aria-hidden="true" className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 bg-fg/20" />
                      <span className="h-2.5 w-2.5 bg-fg/20" />
                      <span className="h-2.5 w-2.5 bg-accent" />
                    </span>
                  </div>
                  <div className="relative aspect-[4/3] bg-accent">
                    <Image
                      src={project.image}
                      alt={`Screenshot of the ${project.title} project showing desktop and mobile views`}
                      fill
                      sizes="(min-width: 1024px) 600px, 92vw"
                      className="object-cover mix-blend-luminosity transition duration-700 group-hover:mix-blend-normal"
                    />
                  </div>
                </div>

                <div
                  data-sketch="box"
                  data-note={i === 0 ? 'case study' : undefined}
                  className="card flex flex-col gap-5 p-8"
                >
                  <span className="font-mono text-sm text-accent">
                    {project.index} / 0{projects.length}
                  </span>
                  <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="text-[15px] text-muted">{project.description}</p>
                  <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                    {project.stack.map(tech => (
                      <li
                        key={tech}
                        className=" border border-line px-3 py-1 font-mono text-xs"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                  {(project.live || project.github) && (
                    <div className="flex flex-wrap gap-3 pt-2">
                      {project.live && (
                        <LinkButton
                          link={project.live}
                          text="Live project"
                          icon={<BsArrowUpRight />}
                        />
                      )}
                      {project.github && (
                        <LinkButton link={project.github} text="Github" icon={<BsGithub />} />
                      )}
                    </div>
                  )}
                </div>
              </article>
            </Sketch>
          ))}
        </div>
      </div>
    </section>
  );
}
