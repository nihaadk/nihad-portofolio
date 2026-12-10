import Sketch from '@/components/sketch/Sketch';
import { cn } from '@/lib/utils';
import type { SectionProps } from '@/types';
import SectionHeading from './SectionHeading';

/**
 * Frame of a content section: anchor, sketch wrapper, heading and optional intro text.
 * The children are drawn as wireframes first, like the heading.
 */
export default function Section({
  content,
  seed,
  children,
  ref,
  className,
  headingClassName,
  trailing,
}: SectionProps) {
  const titleId = `${content.id}-title`;
  return (
    <section
      id={content.id}
      ref={ref}
      aria-labelledby={titleId}
      className={cn('relative py-24', className)}
    >
      <Sketch seed={seed} className="container">
        <SectionHeading content={content} titleId={titleId} className={headingClassName} />
        {content.intro && (
          <p data-sketch="text" className="mb-16 max-w-2xl text-lg text-muted">
            {content.intro}
          </p>
        )}
        {children}
      </Sketch>
      {trailing}
    </section>
  );
}
