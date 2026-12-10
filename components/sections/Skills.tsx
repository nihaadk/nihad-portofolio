import { ArrowUpRight } from 'lucide-react';
import ExternalLink from '@/components/ui/ExternalLink';
import { skills, skillsSection } from '@/content/skills';
import { formatIndex } from '@/lib/format';
import Section from './Section';

export default function Skills() {
  return (
    <Section content={skillsSection} seed={23}>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {skills.map(({ name, url, icon: Icon }, i) => (
          <li key={name} data-sketch="box">
            <ExternalLink
              href={url}
              aria-label={`${name} website`}
              className="card group relative flex aspect-square flex-col justify-between p-4 transition-colors duration-300 hover:border-accent hover:bg-accent sm:aspect-[4/3] sm:p-7 md:aspect-square md:p-5 lg:aspect-[4/3] lg:p-7"
            >
              <span className="flex items-start justify-between">
                <Icon
                  aria-hidden="true"
                  className="text-4xl text-accent transition-colors duration-300 group-hover:text-bg sm:text-7xl md:text-5xl lg:text-7xl"
                />
                <span className="font-mono text-xs text-muted transition-colors group-hover:text-bg">
                  {formatIndex(i)}
                </span>
              </span>
              <span className="flex items-end justify-between gap-3">
                <span className="text-base font-semibold leading-tight tracking-tight group-hover:text-bg sm:text-2xl md:text-lg lg:text-2xl">
                  {name}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-muted opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:text-bg group-hover:opacity-100"
                />
              </span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
