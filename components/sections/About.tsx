import { about, aboutSection, industries } from '@/content/about';
import Section from './Section';

export default function About() {
  return (
    <Section content={aboutSection} seed={7}>
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <p
            data-sketch="text"
            className="text-2xl font-medium leading-snug tracking-tight sm:text-3xl"
          >
            <span className="text-accent">{about.lead.highlight}</span> {about.lead.text}
          </p>
          {about.paragraphs.map(paragraph => (
            <p key={paragraph} data-sketch="text" className="text-lg text-muted">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="lg:col-span-7">
          <h3 className="eyebrow mb-6">{about.industriesTitle}</h3>
          <ul className="border-t border-line">
            {industries.map(industry => (
              <li
                key={industry.name}
                data-sketch="line"
                className="grid gap-2 border-b border-line py-6 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:items-center sm:gap-8"
              >
                <p className="text-3xl font-semibold leading-none tracking-[-0.03em] sm:text-4xl">
                  {industry.name}
                </p>
                <p className="text-muted">{industry.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
