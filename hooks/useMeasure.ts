'use client';

import { useEffect, type RefObject } from 'react';
import type { MeasureOptions } from '@/types';

/**
 * Calls `measure` once the element is ready and again whenever its size changes or the
 * web fonts finish loading. Measurements are batched into one animation frame.
 */
export function useMeasure(
  ref: RefObject<HTMLElement | null>,
  measure: () => void,
  { lazy = false }: MeasureOptions = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    let idle = 0;
    let active = false;

    const schedule = () => {
      if (!active) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    const resizeObserver = new ResizeObserver(schedule);
    const start = () => {
      if (active) return;
      active = true;
      resizeObserver.observe(el);
      schedule();
    };

    let nearViewport: IntersectionObserver | undefined;
    if (lazy) {
      nearViewport = new IntersectionObserver(
        entries => {
          if (!entries.some(entry => entry.isIntersecting)) return;
          nearViewport?.disconnect();
          if ('requestIdleCallback' in window)
            idle = requestIdleCallback(start, { timeout: 600 });
          else start();
        },
        { rootMargin: '120% 0px 120% 0px' },
      );
      nearViewport.observe(el.closest('section') ?? el);
    } else {
      start();
    }

    document.fonts?.ready.then(schedule);

    return () => {
      nearViewport?.disconnect();
      if (idle) cancelIdleCallback(idle);
      resizeObserver.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref, measure, lazy]);
}
