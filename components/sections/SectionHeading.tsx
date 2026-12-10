import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  index: string;
  kicker: string;
  title: string;
  /** word of the title that gets the accent colour */
  highlight?: string;
  note?: string;
  id?: string;
  className?: string;
};

/** Large section title, drawn as a wireframe first (needs a surrounding Sketch). */
export default function SectionHeading({
  index,
  kicker,
  title,
  highlight,
  note,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('mb-14', className)}>
      <p
        data-sketch="line"
        className="eyebrow mb-8 flex flex-wrap items-center gap-x-4 gap-y-2"
      >
        <span className="text-accent">{index}</span>
        <span>{kicker}</span>
      </p>
      <h2
        id={id}
        data-sketch="box"
        data-note={note}
        className="max-w-5xl text-[clamp(2.6rem,7vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]"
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
