import { ArrowUpRight } from 'lucide-react';
import Sketch from '@/components/sketch/Sketch';
import { CONTACT_EMAIL } from '@/lib/site';

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative mt-24 overflow-hidden border-t border-line pt-28 pb-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent/25 blur-[120px]"
      />
      <Sketch seed={41} className="container relative">
        <p data-sketch="line" className="eyebrow mb-10 flex items-center gap-4">
          <span className="text-accent">08</span>
          <span>Let&apos;s build something</span>
        </p>
        <h2 id="contact-title" className="sr-only">
          Contact
        </h2>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          data-sketch="box"
          data-note="primary CTA"
          className="group flex flex-wrap items-end gap-x-6 text-[clamp(3.5rem,13vw,12rem)] font-semibold leading-[0.85] tracking-[-0.05em]"
        >
          <span>Let&apos;s</span>
          <span className="text-accent">talk</span>
          <span className="mb-[0.08em] grid h-[0.8em] w-[0.8em] place-items-center bg-accent text-bg transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight className="h-1/2 w-1/2" aria-hidden="true" />
          </span>
        </a>

        <div className="mt-16">
          <div data-sketch="text">
            <p className="max-w-md text-lg text-muted">
              Open for new projects, collaborations or just a coffee in Zurich. Write me at{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-fg underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>

        <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-xs text-muted">
          <span>© {new Date().getFullYear()} Nihad Kerić</span>
          <span>Built with Next.js, Tailwind &amp; GSAP</span>
          <a href="#home" className="transition-colors hover:text-accent">
            Back to top ↑
          </a>
        </footer>
      </Sketch>
    </section>
  );
}
