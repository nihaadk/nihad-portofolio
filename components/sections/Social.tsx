import { cloneElement } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Sketch from '@/components/sketch/Sketch';
import { socials } from '@/lib/socials';

export default function Social() {
  return (
    <section id="social" aria-labelledby="social-title" className="relative py-24">
      <Sketch seed={5} className="container">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2
            id="social-title"
            data-sketch="box"
            className="text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.04em]"
          >
            Let&apos;s connect<span className="text-accent">.</span>
          </h2>
          <p data-sketch="text" className="max-w-xs text-lg text-muted">
            Let&apos;s connect and exchange knowledge.
          </p>
        </div>

        <ul className="border-t border-line">
          {socials.map(social => (
            <li key={social.name} data-sketch="box">
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-between gap-6 overflow-hidden border-b border-line px-2 py-6 transition-colors duration-500 hover:text-bg sm:px-6 sm:py-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-y-100"
                />
                <span className="relative flex items-center gap-5 sm:gap-8">
                  <span className="text-2xl text-accent transition-colors duration-500 group-hover:text-bg sm:text-4xl">
                    {cloneElement(social.icon, { 'aria-hidden': true } as Record<
                      string,
                      unknown
                    >)}
                  </span>
                  <span className="text-[clamp(2rem,6vw,5rem)] font-semibold leading-none tracking-[-0.04em]">
                    {social.name}
                  </span>
                </span>
                <span className="relative flex items-center gap-4 font-mono text-sm text-muted transition-colors duration-500 group-hover:text-bg">
                  <span className="hidden sm:inline">{social.handle}</span>
                  <ArrowUpRight
                    className="h-7 w-7 transition-transform duration-500 group-hover:rotate-45 sm:h-9 sm:w-9"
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
