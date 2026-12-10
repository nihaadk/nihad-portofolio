import { ArrowUpRight } from 'lucide-react';
import Sketch from '@/components/sketch/Sketch';
import ExternalLink from '@/components/ui/ExternalLink';
import { socialSection, socials } from '@/content/socials';

export default function Social() {
  const titleId = `${socialSection.id}-title`;
  return (
    <section id={socialSection.id} aria-labelledby={titleId} className="relative py-24">
      <Sketch seed={5} className="container">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2
            id={titleId}
            data-sketch="box"
            className="text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.04em]"
          >
            {socialSection.title}
            <span className="text-accent">.</span>
          </h2>
          <p data-sketch="text" className="max-w-xs text-lg text-muted">
            {socialSection.intro}
          </p>
        </div>

        <ul className="border-t border-line">
          {socials.map(({ name, handle, url, icon: Icon }) => (
            <li key={name} data-sketch="box">
              <ExternalLink
                href={url}
                className="group relative flex items-center justify-between gap-6 overflow-hidden border-b border-line px-2 py-6 transition-colors duration-500 hover:text-bg sm:px-6 sm:py-8"
              >
                {/* accent fill that rises from the bottom on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-y-100"
                />
                <span className="relative flex items-center gap-5 sm:gap-8">
                  <Icon
                    aria-hidden="true"
                    className="text-2xl text-accent transition-colors duration-500 group-hover:text-bg sm:text-4xl"
                  />
                  <span className="text-[clamp(2rem,6vw,5rem)] font-semibold leading-none tracking-[-0.04em]">
                    {name}
                  </span>
                </span>
                <span className="relative flex items-center gap-4 font-mono text-sm text-muted transition-colors duration-500 group-hover:text-bg">
                  <span className="hidden sm:inline">{handle}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-7 w-7 transition-transform duration-500 group-hover:rotate-45 sm:h-9 sm:w-9"
                  />
                </span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </Sketch>
    </section>
  );
}
