import { ArrowUpRight } from 'lucide-react';
import ServiceIllustration from '@/components/artifacts/ServiceIllustration';
import { services, servicesSection } from '@/content/services';
import { mailtoWithSubject } from '@/content/site';
import { formatIndex } from '@/lib/format';
import Section from './Section';

export default function Services() {
  return (
    <Section content={servicesSection} seed={11}>
      <ul className="grid gap-5 md:grid-cols-2">
        {services.map((service, i) => (
          <li
            key={service.title}
            data-sketch="box"
            data-note={i === 0 ? 'card · padding 40' : undefined}
            className="card card-hover group relative flex flex-col gap-6 p-6 sm:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="font-mono text-sm text-accent">{formatIndex(i)}</span>
              <a
                aria-label={`Email me about ${service.title}`}
                href={mailtoWithSubject(service.title)}
                className="grid h-12 w-12 shrink-0 place-items-center border border-line text-fg transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-bg"
              >
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
            <div className="flex h-44 items-center justify-center border border-line bg-bg p-6">
              <ServiceIllustration kind={service.illustration} />
            </div>
            <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {service.title}
            </h3>
            <p className="text-muted">{service.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
