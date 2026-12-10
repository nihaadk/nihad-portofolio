import { ArrowDown } from 'lucide-react';
import KeywordSketch from '@/components/artifacts/KeywordSketch';
import Sketch from '@/components/sketch/Sketch';
import HireMeButton from '@/components/ui/HireMeButton';
import { aboutSection } from '@/content/about';
import { hero } from '@/content/hero';

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-[72px]"
    >
      <Sketch
        mode="load"
        seed={3}
        className="container flex min-h-[calc(100svh-72px)] flex-col justify-center gap-12 py-16"
      >
        <div>
          <p data-sketch="line" className="eyebrow flex items-center gap-3">
            <span aria-hidden="true" className="h-2 w-2 bg-accent" />
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            data-sketch="box"
            className="mt-5 w-fit text-[clamp(2.4rem,5.5vw,5rem)] font-semibold leading-[0.95] tracking-[-0.04em]"
          >
            <span className="sr-only">{hero.greeting} </span>
            {hero.name}
          </h1>
        </div>

        <KeywordSketch label={hero.keywords} />

        <div data-sketch="box" className="flex w-fit flex-wrap items-center gap-3">
          <HireMeButton withIcon />
          <a href={hero.secondaryCta.href} className="btn btn-ghost">
            {hero.secondaryCta.label}
          </a>
        </div>

        <a
          href={`#${aboutSection.id}`}
          aria-label="Scroll down"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted transition-colors hover:text-accent lg:block"
        >
          <ArrowDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
        </a>
      </Sketch>
    </section>
  );
}
