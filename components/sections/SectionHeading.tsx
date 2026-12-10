import { cn } from '@/lib/utils';
import type { SectionHeadingProps } from '@/types';
import SectionEyebrow from './SectionEyebrow';

/** Large section title, drawn as a wireframe first (needs a surrounding Sketch). */
export default function SectionHeading({ content, titleId, className }: SectionHeadingProps) {
  const { index, kicker, title, highlight, note } = content;
  return (
    <div className={cn('mb-14', className)}>
      <SectionEyebrow index={index} className="mb-8">
        {kicker}
      </SectionEyebrow>
      <h2
        id={titleId}
        data-sketch="box"
        data-note={note}
        className="max-w-5xl text-[min(9.5vw,clamp(2.6rem,7vw,6.5rem))] font-semibold leading-[0.95] tracking-[-0.04em]"
      >
        {title.split(' ').map((word, i) => (
          <span
            key={i}
            className={cn('mr-[0.22em] inline-block', word === highlight && 'text-accent')}
          >
            {word}
          </span>
        ))}
      </h2>
    </div>
  );
}
