import { ArrowUpRight } from 'lucide-react';
import Sketch from '@/components/sketch/Sketch';
import { contact } from '@/content/contact';
import { CONTACT_EMAIL, MAILTO, SITE_NAME } from '@/content/site';
import SectionEyebrow from './SectionEyebrow';

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative mt-24 overflow-hidden border-t border-line pt-28 pb-10"
    >
      {/* soft accent glow behind the call to action */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent/25 blur-[120px]"
      />
      <Sketch seed={41} className="container relative">
        <SectionEyebrow index={contact.index} className="mb-10">
          {contact.eyebrow}
        </SectionEyebrow>
        <h2 id="contact-title" className="sr-only">
          {contact.title}
        </h2>
        <a
          href={MAILTO}
          data-sketch="box"
          data-note="primary CTA"
          className="group flex flex-wrap items-end gap-x-6 text-[clamp(3.5rem,13vw,12rem)] font-semibold leading-[0.85] tracking-[-0.05em]"
        >
          <span>{contact.cta.before}</span>
          <span className="text-accent">{contact.cta.highlight}</span>
          <span className="mb-[0.08em] grid h-[0.8em] w-[0.8em] place-items-center bg-accent text-bg transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight className="h-1/2 w-1/2" aria-hidden="true" />
          </span>
        </a>

        <p data-sketch="text" className="mt-16 max-w-md text-lg text-muted">
          {contact.text}{' '}
          <a
            href={MAILTO}
            className="font-medium text-fg underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
          >
            {CONTACT_EMAIL}
          </a>
        </p>

        <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-xs text-muted">
          <span>
            © {new Date().getFullYear()} {SITE_NAME}
          </span>
          <span>{contact.builtWith}</span>
          <a href="#home" className="transition-colors hover:text-accent">
            {contact.backToTop}
          </a>
        </footer>
      </Sketch>
    </section>
  );
}
