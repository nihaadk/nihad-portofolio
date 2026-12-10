'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MOTION_REDUCED } from '@/lib/gsap';
import type { CarouselState } from '@/types';

const EDGE = 2; // px tolerance for "at the start / at the end"

/**
 * State and navigation for a horizontal scroll-snap carousel. Attach `ref` to the
 * scroll container (it must be `position: relative`); its children are the slides.
 */
export function useCarousel<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState<CarouselState>({
    index: 0,
    count: 0,
    canPrev: false,
    canNext: false,
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const slides = Array.from(el.children) as HTMLElement[];
      if (!slides.length) return;
      const start = slides[0].offsetLeft;
      const max = el.scrollWidth - el.clientWidth;
      let index = 0;
      let closest = Infinity;
      slides.forEach((slide, i) => {
        const distance = Math.abs(slide.offsetLeft - start - el.scrollLeft);
        if (distance < closest) {
          closest = distance;
          index = i;
        }
      });
      // the last slides may never reach the left edge, so the end counts as the last slide
      if (el.scrollLeft >= max - EDGE) index = slides.length - 1;
      setState({
        index,
        count: slides.length,
        canPrev: el.scrollLeft > EDGE,
        canNext: el.scrollLeft < max - EDGE,
      });
    };

    update();
    el.addEventListener('scroll', update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      resize.disconnect();
    };
  }, []);

  const goTo = useCallback((index: number) => {
    const el = ref.current;
    if (!el) return;
    const slides = Array.from(el.children) as HTMLElement[];
    const target = slides[Math.max(0, Math.min(index, slides.length - 1))];
    if (!target) return;
    const reduced = window.matchMedia(MOTION_REDUCED).matches;
    el.scrollTo({
      left: target.offsetLeft - slides[0].offsetLeft,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, []);

  return {
    ref,
    ...state,
    prev: () => goTo(state.index - 1),
    next: () => goTo(state.index + 1),
  };
}
