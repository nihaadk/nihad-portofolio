'use client';

import { gsap, MOTION_OK, MOTION_REDUCED, useGSAP } from '@/lib/gsap';
import type { MotionOptions, MotionSetup } from '@/types';

/**
 * GSAP animations that respect `prefers-reduced-motion`. Everything created in `setup`
 * is reverted automatically when the component unmounts or the media query stops matching.
 */
export function useMotion(setup: MotionSetup, options: MotionOptions = {}) {
  const {
    scope,
    query = MOTION_OK,
    reduced,
    // always pass an array: useGSAP treats a present-but-undefined key as "run on every render"
    dependencies = [],
    revertOnUpdate = false,
  } = options;
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(query, setup);
      if (reduced) mm.add(MOTION_REDUCED, reduced);
    },
    { scope, dependencies, revertOnUpdate },
  );
}
