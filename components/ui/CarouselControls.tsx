import { ArrowLeft, ArrowRight } from 'lucide-react';
import { formatCount, formatIndex } from '@/lib/format';
import type { CarouselControlsProps } from '@/types';

const BUTTON =
  'grid h-12 w-12 shrink-0 place-items-center border border-line text-fg transition-colors hover:border-accent hover:bg-accent hover:text-bg disabled:pointer-events-none disabled:opacity-30';

/** Progress bar, counter and previous/next buttons below a carousel. */
export default function CarouselControls({
  index,
  count,
  canPrev,
  canNext,
  onPrev,
  onNext,
  controls,
}: CarouselControlsProps) {
  const progress = count ? (index + 1) / count : 0;
  return (
    <div className="mt-8 flex items-center gap-4 sm:gap-6">
      <span aria-live="polite" className="font-mono text-xs text-muted">
        <span className="text-accent">{formatIndex(index)}</span> / {formatCount(count)}
      </span>
      <div aria-hidden="true" className="h-px flex-1 bg-line">
        <div
          className="h-px origin-left bg-accent transition-transform duration-500"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          aria-controls={controls}
          aria-label="Previous"
          onClick={onPrev}
          disabled={!canPrev}
          className={BUTTON}
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-controls={controls}
          aria-label="Next"
          onClick={onNext}
          disabled={!canNext}
          className={BUTTON}
        >
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
