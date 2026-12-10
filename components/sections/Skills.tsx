import { cloneElement } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Sketch from '@/components/sketch/Sketch';
import SectionHeading from './SectionHeading';
import { skills } from '@/lib/content';

export default function Skills() {
  return (
    <section aria-labelledby="skills-title" className="relative py-24">
      <Sketch seed={23} className="container">
        <SectionHeading
          id="skills-title"
          index="06"
          kicker="the toolbox"
          title="Tool box"
          highlight="box"
        />
        <p data-sketch="text" className="mb-14 max-w-2xl text-lg text-muted">
          {skills.description}
        </p>

        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {skills.skillList.map((skill, i) => (
            <li key={skill.name} data-sketch="box">
              <a
                href={skill.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${skill.name} website`}
                className="card group relative flex aspect-[4/3] flex-col justify-between p-5 transition-colors duration-300 hover:border-accent hover:bg-accent sm:p-7"
              >
                <span className="flex items-start justify-between">
                  <span className="text-5xl text-accent transition-colors duration-300 group-hover:text-bg sm:text-7xl">
                    {cloneElement(skill.icon, { 'aria-hidden': true } as Record<
                      string,
                      unknown
                    >)}
                  </span>
                  <span className="font-mono text-xs text-muted transition-colors group-hover:text-bg">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </span>
                <span className="flex items-end justify-between gap-3">
                  <span className="text-lg font-semibold tracking-tight group-hover:text-bg sm:text-2xl">
                    {skill.name}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-muted opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:text-bg group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Sketch>
    </section>
  );
}
