'use client';

import { useEffect } from 'react';
import { ScrollTrigger } from '@/lib/gsap';

/** Recalculates all scroll positions once fonts and images have settled the layout. */
export default function ScrollRefresh() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);
  return null;
}
