export type SketchKind = 'box' | 'image' | 'text' | 'circle' | 'line';

/** `load` draws once after page load (hero), `scroll` ties drawing to the scroll position. */
export type SketchMode = 'scroll' | 'load';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Deterministic random number generator, returns values in [0, 1). */
export type Rand = () => number;

/** A measured `data-sketch` target and the wireframe paths drawn for it. */
export interface SketchShape {
  kind: SketchKind;
  rect: Rect;
  paths: string[];
  note?: { x: number; y: number; text: string; arrow: string };
}

/** Everything needed to build the draw-then-reveal timeline of one sketch target. */
export interface SketchTimelineOptions {
  target: HTMLElement;
  group: SVGGElement;
  kind: SketchKind;
  index: number;
  mode: SketchMode;
  containerAnimation: gsap.core.Animation | null;
}
