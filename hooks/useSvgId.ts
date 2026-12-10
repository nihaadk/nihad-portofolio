'use client';

import { useId } from 'react';

/** A unique id that is safe to use in SVG references like `url(#id)`. */
export function useSvgId(prefix: string) {
  return `${prefix}-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
}
