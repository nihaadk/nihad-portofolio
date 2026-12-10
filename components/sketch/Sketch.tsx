'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useMeasure } from '@/hooks/useMeasure';
import { useMotion } from '@/hooks/useMotion';
import { useSvgId } from '@/hooks/useSvgId';
import { gsap } from '@/lib/gsap';
import { noteArrow, seeded, shapePaths } from '@/lib/sketch';
import { cn } from '@/lib/utils';
import type { SketchKind, SketchProps, SketchShape, SketchTimelineOptions } from '@/types';

/** Final opacity of the sketch strokes once the real element is shown. */
const RESTING_OPACITY: Record<SketchKind, number> = {
  box: 0.25,
  circle: 0.25,
  line: 0.25,
  image: 0,
  text: 0,
};

/** Sketch notes are only drawn from this width up. */
const NOTES_QUERY = '(min-width: 768px)';

const KINDS: SketchKind[] = ['box', 'image', 'text', 'circle', 'line'];

declare global {
  interface Window {
    __sketchReady?: boolean;
  }
}

/**
 * Timeline of one sketch target: draw the wireframe strokes (and note), then reveal the real
 * element with a clip-path wipe. In `load` mode the element stays visible and only the
 * wireframe is drawn over it, so the hero paints immediately.
 */
function sketchTimeline({
  target,
  group,
  kind,
  index,
  mode,
  containerAnimation,
}: SketchTimelineOptions) {
  const onLoad = mode === 'load';
  const horizontal = Boolean(containerAnimation);
  const strokes = group.querySelectorAll('[data-stroke]');
  const note = group.querySelectorAll('[data-note-text]');
  const noteArrowPath = group.querySelectorAll('[data-note-arrow]');
  const hatch = group.querySelectorAll('[data-hatch]');

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    delay: onLoad ? 0.25 + index * 0.12 : 0,
    scrollTrigger: onLoad
      ? undefined
      : {
          trigger: target,
          containerAnimation: containerAnimation ?? undefined,
          start: horizontal ? 'left 92%' : 'top 90%',
          end: horizontal ? 'left 50%' : 'clamp(top 48%)',
          scrub: 0.6,
        },
  });

  tl.set(group, { autoAlpha: 1 }, 0).fromTo(
    strokes,
    { drawSVG: '0%' },
    {
      drawSVG: '100%',
      duration: onLoad ? 0.5 : 1,
      stagger: onLoad ? 0.08 : 0.15,
      ease: onLoad ? 'power1.inOut' : 'none',
    },
    0,
  );
  tl.addLabel('reveal');

  if (note.length) {
    tl.fromTo(note, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.1);
    tl.fromTo(noteArrowPath, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.4 }, 0.3);
  }
  if (hatch.length) {
    tl.fromTo(hatch, { opacity: 0 }, { opacity: 0.55, duration: 0.3 }, 'reveal-=0.2');
    tl.to(hatch, { opacity: 0, duration: 0.3 }, 'reveal+=0.1');
  }

  if (!onLoad) {
    const fromLeft = index % 2 === 0;
    tl.fromTo(
      target,
      {
        autoAlpha: 1,
        clipPath: fromLeft ? 'inset(-60px 100% -60px -60px)' : 'inset(-60px -60px 100% -60px)',
      },
      { clipPath: 'inset(-60px -60px -60px -60px)', duration: 0.9, ease: 'power2.inOut' },
      'reveal',
    );
  }

  // the wireframe settles into a faint trace
  tl.to(
    strokes,
    { opacity: RESTING_OPACITY[kind], duration: 0.5 },
    onLoad ? 'reveal+=0.2' : '<0.3',
  );
  if (noteArrowPath.length) tl.to(noteArrowPath, { opacity: 0.55, duration: 0.5 }, '<');
}

/**
 * Wraps a block of content. Every descendant with `data-sketch="box|image|text|circle|line"`
 * is first drawn as a wireframe (optionally annotated via `data-note`), then revealed.
 */
export default function Sketch({
  children,
  className,
  mode = 'scroll',
  containerAnimation = null,
  seed = 1,
}: SketchProps) {
  const root = useRef<HTMLDivElement>(null);
  const hatchId = useSvgId('hatch');
  const [shapes, setShapes] = useState<SketchShape[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  const targets = useCallback((): HTMLElement[] => {
    const el = root.current;
    if (!el) return [];
    return Array.from(el.querySelectorAll<HTMLElement>('[data-sketch]')).filter(
      t => t.closest('[data-sketch-root]') === el,
    );
  }, []);

  const measure = useCallback(() => {
    const el = root.current;
    if (!el) return;
    const base = el.getBoundingClientRect();
    // notes need room next to the element; on narrow screens they would cover the content
    const showNotes = window.matchMedia(NOTES_QUERY).matches;
    const next = targets().map((t, i): SketchShape => {
      const r = t.getBoundingClientRect();
      const rect = { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height };
      const kindAttr = t.dataset.sketch as SketchKind;
      const kind = KINDS.includes(kindAttr) ? kindAttr : 'box';
      const style = getComputedStyle(t);
      const lh = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.3 || 24;
      const rand = seeded(seed * 7919 + i * 131 + 17);
      const shape: SketchShape = { kind, rect, paths: shapePaths(kind, rect, rand, lh) };
      const text = t.dataset.note;
      if (text && showNotes) {
        const nx = rect.x + 6;
        const ny = Math.max(rect.y - 14, 16);
        const textW = text.length * 8.2;
        shape.note = {
          x: nx,
          y: ny,
          text,
          arrow: noteArrow(nx + textW + 6, ny - 6, nx + textW + 26, rect.y + 8, rand),
        };
      }
      return shape;
    });
    setSize({ w: base.width, h: base.height });
    setShapes(next);
  }, [seed, targets]);

  // the hero measures right away, all other sections once they come close to the viewport
  useMeasure(root, measure, { lazy: mode === 'scroll' });

  // lets the boot script know that hydration worked (see layout.tsx)
  useEffect(() => {
    window.__sketchReady = true;
  }, []);

  /** the sketch targets and their stroke groups, once both are rendered and match up */
  const layers = () => {
    const els = targets();
    const svg = root.current?.querySelector('svg[data-sketch-layer]');
    if (!svg || !shapes.length || shapes.length !== els.length) return null;
    return {
      els,
      groups: gsap.utils.toArray<SVGGElement>(svg.querySelectorAll('[data-sketch-group]')),
    };
  };

  useMotion(
    () => {
      const found = layers();
      found?.els.forEach((target, i) => {
        const group = found.groups[i];
        if (group)
          sketchTimeline({
            target,
            group,
            kind: shapes[i].kind,
            index: i,
            mode,
            containerAnimation,
          });
      });
    },
    {
      scope: root,
      dependencies: [shapes, containerAnimation, mode],
      revertOnUpdate: true,
      // reduced motion: real content right away, wireframe only as a faint trace
      reduced: () => {
        const found = layers();
        if (!found) return;
        gsap.set(found.els, { autoAlpha: 1 });
        gsap.set(found.groups, { autoAlpha: 0.2 });
      },
    },
  );

  return (
    <div
      ref={root}
      data-sketch-root=""
      data-sketch-mode={mode}
      className={cn('relative', className)}
    >
      {children}
      {shapes.length > 0 && (
        <svg
          data-sketch-layer=""
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute left-0 top-0 z-20 overflow-visible text-sketch"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
        >
          <defs>
            <pattern
              id={hatchId}
              width="9"
              height="9"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line x1="0" y1="0" x2="0" y2="9" stroke="currentColor" strokeWidth="1.4" />
            </pattern>
          </defs>
          {shapes.map((shape, i) => (
            <g key={i} data-sketch-group="" className="sk-group">
              {shape.kind === 'image' && (
                <rect
                  data-hatch=""
                  x={shape.rect.x}
                  y={shape.rect.y}
                  width={shape.rect.w}
                  height={shape.rect.h}
                  fill={`url(#${hatchId})`}
                  opacity="0"
                />
              )}
              {shape.paths.map((d, j) => (
                <path
                  key={j}
                  data-stroke=""
                  d={d}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={shape.kind === 'text' ? 1.8 : 1.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
              {shape.note && (
                <>
                  <text
                    data-note-text=""
                    x={shape.note.x}
                    y={shape.note.y}
                    className="fill-accent font-mono text-[11px] uppercase tracking-[0.14em]"
                  >
                    {shape.note.text}
                  </text>
                  <path
                    data-note-arrow=""
                    d={shape.note.arrow}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </>
              )}
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
