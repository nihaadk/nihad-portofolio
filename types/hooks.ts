import type { RefObject } from 'react';

/** Animation setup of `useMotion`; may return a cleanup function. */
export type MotionSetup = () => void | (() => void);

export interface MotionOptions {
  scope?: RefObject<Element | null>;
  /** media query the animation runs under, defaults to "no reduced motion" */
  query?: string;
  /** optional setup for users who prefer reduced motion */
  reduced?: MotionSetup;
  dependencies?: unknown[];
  revertOnUpdate?: boolean;
}

export interface MeasureOptions {
  /**
   * Wait until the surrounding section comes close to the viewport (and the browser is idle)
   * before measuring, so the initial load does not lay out the whole page at once.
   */
  lazy?: boolean;
}

export interface CarouselState {
  /** slide whose left edge is closest to the scroll position */
  index: number;
  count: number;
  canPrev: boolean;
  canNext: boolean;
}
