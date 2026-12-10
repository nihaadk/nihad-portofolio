import { ArrowUpRight } from 'lucide-react';
import ServiceIllustration, {
  type IllustrationKind,
} from '@/components/artifacts/ServiceIllustration';
import Sketch from '@/components/sketch/Sketch';
import SectionHeading from './SectionHeading';
import { services } from '@/lib/content';
import { CONTACT_EMAIL } from '@/lib/site';

const ART: IllustrationKind[] = ['web', 'ux', 'architecture', 'ai'];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24">
      <Sketch seed={11} className="container">
        <SectionHeading
          id="services-title"
          index="02"
          kicker="What I can do for you"
          title="What I do"
          highlight="do"
          note="H2 · 6.5rem"
        />

        <ul className="grid gap-5 md:grid-cols-2">
          {services.map((service, i) => (
            <li
              key={service.number}
              data-sketch="box"
              data-note={i === 0 ? 'card · padding 40' : undefined}
              className="card card-hover group relative flex flex-col gap-6 p-8 sm:p-10"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-sm text-accent">{service.number}</span>
                <a
                  aria-label={`Email me about ${service.title}`}
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(service.title)}`}
                  className="grid h-12 w-12 shrink-0 place-items-center border border-line text-fg transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-bg"
                >
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
              <div className="flex h-44 items-center justify-center border border-line bg-bg p-6">
                <ServiceIllustration kind={ART[i]} />
              </div>
              <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {service.title}
              </h3>
              <p className="text-muted">{service.description}</p>
            </li>
          ))}
        </ul>
      </Sketch>
    </section>
  );
}
