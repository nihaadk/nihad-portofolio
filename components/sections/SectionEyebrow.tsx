import { cn } from '@/lib/utils';
import type { SectionEyebrowProps } from '@/types';

/** Small mono line above a section title: running number + kicker. */
export default function SectionEyebrow({ index, children, className }: SectionEyebrowProps) {
  return (
    <p
      data-sketch="line"
      className={cn('eyebrow flex flex-wrap items-center gap-x-4 gap-y-2', className)}
    >
      <span className="text-accent">{index}</span>
      <span>{children}</span>
    </p>
  );
}
